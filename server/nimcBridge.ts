// ============================================================================
// AETERNAS SOVEREIGN FORGE - NIMC NINAuth v2 BRIDGE
// COMPLIANCE: NDPA 2026, GAID 2025
// ============================================================================

export class NIMCBridge {
  private clientId: string | undefined;
  private clientSecret: string | undefined;
  private authUrl: string | undefined;
  private apiUrl: string | undefined;
  private accessToken: string | null = null;
  private tokenExpiry: number = 0;

  constructor() {
    this.clientId = process.env.NIMC_CLIENT_ID;
    this.clientSecret = process.env.NIMC_CLIENT_SECRET;
    this.authUrl = process.env.NIMC_AUTH_URL || 'https://api.nimc.gov.ng/oauth2/token';
    this.apiUrl = process.env.NIMC_API_URL || 'https://api.nimc.gov.ng/v2/verify';
  }

  /**
   * Authenticates with the NIMC Gateway using Client Credentials flow.
   */
  private async authenticate(): Promise<void> {
    if (!this.clientId || !this.clientSecret) {
      console.warn('[NIMC_BRIDGE] Missing credentials. Falling back to Sovereign Sandbox Mode.');
      return;
    }

    if (this.accessToken && Date.now() < this.tokenExpiry) {
      return; // Token still valid
    }

    try {
      const response = await fetch(this.authUrl!, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          'Authorization': `Basic ${Buffer.from(`${this.clientId}:${this.clientSecret}`).toString('base64')}`
        },
        body: new URLSearchParams({ grant_type: 'client_credentials' })
      });

      if (!response.ok) throw new Error('NIMC Authentication Failed');

      const data = await response.json();
      this.accessToken = data.access_token;
      this.tokenExpiry = Date.now() + (data.expires_in * 1000) - 60000; // Buffer of 1 min
      console.log('[NIMC_BRIDGE] Successfully authenticated with NIMC Gateway.');
    } catch (error) {
      console.error('[NIMC_BRIDGE_ERROR]', error);
      throw new Error('Failed to establish secure connection to NIMC Gateway.');
    }
  }

  /**
   * Verifies a NIN against the NIMC database.
   * @param nin The 11-digit National Identification Number
   */
  public async verifyNIN(nin: string): Promise<{ isValid: boolean; data?: any; error?: string }> {
    // 1. Basic validation
    if (!nin || nin.length !== 11 || !/^\d+$/.test(nin)) {
      return { isValid: false, error: 'Invalid NIN format. Must be 11 digits.' };
    }

    // 2. Sandbox Mode (If no real credentials exist)
    if (!this.clientId || !this.clientSecret) {
      console.log(`[NIMC_SANDBOX] Simulating verification for NIN: ${nin}`);
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 600));
      return { 
        isValid: true, 
        data: { nin, status: 'VERIFIED_SANDBOX', timestamp: new Date().toISOString() } 
      };
    }

    // 3. Production Mode (Real NIMC API Call)
    try {
      await this.authenticate();

      const response = await fetch(`${this.apiUrl}/${nin}`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${this.accessToken}`,
          'Accept': 'application/json',
          'X-Request-ID': `ASI-${Date.now()}`
        }
      });

      if (response.status === 404) {
        return { isValid: false, error: 'NIN not found in national database.' };
      }

      if (!response.ok) {
        throw new Error(`NIMC API Error: ${response.status}`);
      }

      const data = await response.json();
      return { isValid: true, data };

    } catch (error: any) {
      console.error('[NIMC_VERIFICATION_ERROR]', error);
      return { isValid: false, error: 'NIMC Gateway unreachable.' };
    }
  }
}

export const nimcGateway = new NIMCBridge();
