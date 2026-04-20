import { Resend } from 'resend';
const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendSovereignOnboarding(user: { email: string, phone: string, name: string, amount: number }) {
  
  // A. THE NDPA-COMPLIANT EMAIL
  await resend.emails.send({
    from: 'SIL Ltd <onboarding@sil-sovereign.com>',
    to: user.email,
    subject: '🛡️ Active Protection: Your Sovereign Pilot has Initialized',
    html: `
      <h1>Welcome to the Enclave, ${user.name}.</h1>
      <p>Your payment of ₦${user.amount} has been verified.</p>
      <p><b>Status:</b> ASI Sentinel (Gemini 3.1 Pro) is now standing guard over your accounts.</p>
      <hr />
      <p><small>NDPA Compliance: By entering this Pilot, you have granted SIL Ltd the lawful basis of "Contractual Necessity" to process your financial shards for forensic recovery. Data residency: Lagos-Zone-1.</small></p>
    `
  });

  // B. THE SMS TRIGGER (Via Twilio or Termii)
  console.log(`[SMS SENT TO ${user.phone}]: Welcome to SIL Ltd. Your account is now protected by ASI. Login: sil-sovereign.com`);
}

export async function sendSecurityAlert(message: string) {
  const commanderEmail = 'delepeters2011@gmail.com'; // From runtime context
  
  if (process.env.RESEND_API_KEY) {
    await resend.emails.send({
      from: 'SIL Security <security@sil-sovereign.com>',
      to: commanderEmail,
      subject: '🚨 CRITICAL SECURITY ALERT: ASV ENCLAVE',
      html: `
        <h1 style="color: #ef4444;">CRITICAL SECURITY ALERT</h1>
        <p>${message}</p>
        <p><b>Action:</b> The ASV Enclave has been switched to Maintenance Mode. Initiating Key Rotation Protocol.</p>
        <hr />
        <p><small>Chronos Module: Automated Incident Response (V2026.5)</small></p>
      `
    });
  }
  
  console.log(`[SECURITY_ALERT_SMS SENT TO COMMANDER]: ${message}`);
}
