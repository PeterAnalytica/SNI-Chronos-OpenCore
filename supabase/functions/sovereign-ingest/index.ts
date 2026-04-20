import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.7.1";
import { AwsClient } from "https://esm.sh/aws4fetch@1.0.17";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    // 1. Authenticate the user via Supabase Auth
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      throw new Error('Missing Authorization header');
    }

    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? '',
      { global: { headers: { Authorization: authHeader } } }
    );

    const { data: { user }, error: authError } = await supabaseClient.auth.getUser();
    if (authError || !user) {
      throw new Error('Unauthorized: Invalid or expired token');
    }

    // 2. Receive multipart file upload from Flutter mobile app
    const formData = await req.formData();
    const file = formData.get('file') as File;
    
    if (!file) {
      throw new Error('No file uploaded in form data');
    }

    const fileBuffer = await file.arrayBuffer();
    const fileBytes = new Uint8Array(fileBuffer);

    // 3. Generate Forensic Hash (SHA-256)
    const hashBuffer = await crypto.subtle.digest('SHA-256', fileBytes);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const fileHash = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');

    // 4. Stream file to Oracle Cloud Object Storage using aws4fetch
    const oracleRegion = Deno.env.get('ORACLE_REGION') ?? 'us-ashburn-1';
    const oracleEndpoint = Deno.env.get('ORACLE_ENDPOINT') ?? ''; // e.g., https://<namespace>.compat.objectstorage.<region>.oraclecloud.com
    const oracleBucket = Deno.env.get('ORACLE_BUCKET_NAME') ?? 'sovereign-vault';
    
    const aws = new AwsClient({
      accessKeyId: Deno.env.get('ORACLE_ACCESS_KEY') ?? '',
      secretAccessKey: Deno.env.get('ORACLE_SECRET_KEY') ?? '',
      service: 's3',
      region: oracleRegion,
    });

    const objectKey = `${user.id}/${fileHash}-${file.name}`;
    // Oracle S3 compatibility URL format: {endpoint}/{bucket}/{key}
    const oracleStorageUrl = `${oracleEndpoint.replace(/\/$/, '')}/${oracleBucket}/${objectKey}`;

    const oracleResponse = await aws.fetch(oracleStorageUrl, {
      method: 'PUT',
      headers: {
        'Content-Type': file.type || 'application/octet-stream',
        'Content-Length': file.size.toString(),
      },
      body: fileBytes,
    });

    if (!oracleResponse.ok) {
      const errorText = await oracleResponse.text();
      throw new Error(`Oracle Storage Upload Failed: ${oracleResponse.status} - ${errorText}`);
    }

    // 5. Forensic Step: Send POST request to Sovereign VPS (159.198.43.58)
    const vpsUrl = 'http://159.198.43.58:8080/api/v1/residency/audit';
    const vpsPayload = {
      filename: file.name,
      sha256_hash: fileHash,
      oracle_storage_url: oracleStorageUrl,
      user_id: user.id,
      timestamp: new Date().toISOString(),
      dpi_node: 'ASI-Edge-01'
    };

    const vpsResponse = await fetch(vpsUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${Deno.env.get('VPS_SECURE_TOKEN')}`
      },
      body: JSON.stringify(vpsPayload)
    });

    if (!vpsResponse.ok) {
      console.warn(`VPS Audit Logging failed: ${vpsResponse.status}`, await vpsResponse.text());
    }

    // 6. Return the SHA-256 hash to the mobile app as 'Sovereign Receipt'
    return new Response(
      JSON.stringify({ 
        message: 'Sovereign Ingestion Complete', 
        sovereign_receipt: fileHash,
        oracle_url: oracleStorageUrl
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 200 }
    );

  } catch (error: any) {
    console.error('Ingestion Error:', error.message);
    return new Response(
      JSON.stringify({ error: error.message }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 400 }
    );
  }
});
