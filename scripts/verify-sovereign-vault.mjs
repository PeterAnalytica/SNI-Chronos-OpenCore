import 'dotenv/config';
import Flutterwave from 'flutterwave-node-v3';
import { Resend } from 'resend';
import { TwitterApi } from 'twitter-api-v2';
import axios from 'axios';

const log = (name, status, msg = '') => {
  const icon = status ? '✅' : '❌';
  console.log(`${icon} [${name.padEnd(20)}] : ${status ? 'ACTIVE' : 'FAILED'} ${msg}`);
};

async function verifyAllSystems() {
  console.log("🛡️ INITIALIZING SIL LTD PILOT PRE-FLIGHT CHECK...\n");

  // 1. FINANCIAL RAIL (FLUTTERWAVE LIVE)
  try {
    const flw = new Flutterwave(process.env.FLW_LIVE_PUBLIC_KEY, process.env.FLW_LIVE_SECRET_KEY);
    const response = await flw.Bank.country({ country: 'NG' });
    log('FLUTTERWAVE_LIVE', response.status === 'success');
  } catch (e) { log('FLUTTERWAVE_LIVE', false, e.message); }

  // 2. COMMUNICATION (RESEND)
  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { data } = await resend.apiKeys.list();
    log('RESEND_EMAIL', !!data);
  } catch (e) { log('RESEND_EMAIL', false); }

  // 4. SOCIAL SOVEREIGNTY (X/TWITTER)
  try {
    const twitter = new TwitterApi(process.env.TWITTER_API_KEY);
    await twitter.v2.me(); // Verify App-only or User token
    log('TWITTER_X_API', true);
  } catch (e) { log('TWITTER_X_API', false, "Check permissions"); }

  // 5. BLOCKCHAIN LAYER (PI NETWORK - MOCK CHECK)
  try {
    // Pi requires SDK inside Pi Browser, but we can ping their platform API
    const piCheck = process.env.PI_API_KEY ? true : false;
    log('PI_NETWORK_API', piCheck);
  } catch (e) { log('PI_NETWORK_API', false); }

  // 6. INTERNAL ENCRYPTION (ASV & CHRONOS)
  const hasSalt = process.env.CHRONOS_SYSTEM_SALT?.length > 16;
  const hasPrivateKey = process.env.ASV_PRIVATE_KEY?.includes('BEGIN');
  log('CHRONOS_SALT', hasSalt);
  log('ASV_PRIVATE_KEY', hasPrivateKey);

  console.log("\n🚀 PILOT READINESS STATUS: " + (hasSalt && hasPrivateKey ? "READY FOR LIFTOFF" : "HOLD DEPLOYMENT"));
}

verifyAllSystems();
