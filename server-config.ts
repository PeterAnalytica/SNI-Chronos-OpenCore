import dotenv from 'dotenv';

dotenv.config();

const requiredEnvVars = [
  'GEMINI_API_KEY',
  'ASV_PRIVATE_KEY',
  'APP_URL',
  'SUPABASE_ANON_KEY',
  'SUPABASE_URL',
  'PI_API_KEY',
  'NSIA_ATTESTATION_SECRET',
  'FIRS_API_KEY',
  'NIMC_NINAUTH_SECRET',
  'NIMC_CLIENT_ID',
  'NIMC_AUTH_URL',
  'FLW_SECRET_HASH',
  'VAPID_PUBLIC_KEY',
  'VAPID_PRIVATE_KEY',
  'TELEGRAM_BOT_TOKEN',
  'TELEGRAM_CHAT_ID',
  'TWITTER_API_KEY',
  'FACEBOOK_ACCESS_TOKEN',
  'ADMIN_EMAIL',
  'SENDGRID_API_KEY'
];

export const config = {
  GEMINI_API_KEY: process.env.GEMINI_API_KEY,
  ASV_PRIVATE_KEY: process.env.ASV_PRIVATE_KEY,
  APP_URL: process.env.APP_URL,
  SUPABASE_ANON_KEY: process.env.SUPABASE_ANON_KEY,
  SUPABASE_URL: process.env.SUPABASE_URL,
  PI_API_KEY: process.env.PI_API_KEY,
  NSIA_ATTESTATION_SECRET: process.env.NSIA_ATTESTATION_SECRET,
  FIRS_API_KEY: process.env.FIRS_API_KEY,
  NIMC_NINAUTH_SECRET: process.env.NIMC_NINAUTH_SECRET,
  NIMC_CLIENT_ID: process.env.NIMC_CLIENT_ID,
  NIMC_AUTH_URL: process.env.NIMC_AUTH_URL,
  FLW_SECRET_HASH: process.env.FLW_SECRET_HASH,
  VAPID_PUBLIC_KEY: process.env.VAPID_PUBLIC_KEY,
  VAPID_PRIVATE_KEY: process.env.VAPID_PRIVATE_KEY,
  TELEGRAM_BOT_TOKEN: process.env.TELEGRAM_BOT_TOKEN,
  TELEGRAM_CHAT_ID: process.env.TELEGRAM_CHAT_ID,
  TWITTER_API_KEY: process.env.TWITTER_API_KEY,
  FACEBOOK_ACCESS_TOKEN: process.env.FACEBOOK_ACCESS_TOKEN,
  ADMIN_EMAIL: process.env.ADMIN_EMAIL,
  SENDGRID_API_KEY: process.env.SENDGRID_API_KEY,
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: parseInt(process.env.PORT || '3000', 10),
};

export function validateConfig() {
  const missingVars = requiredEnvVars.filter(varName => !process.env[varName]);
  if (missingVars.length > 0) {
    console.error(`[CRITICAL FAILURE] Missing required environment variables: ${missingVars.join(', ')}`);
    process.exit(1);
  }
  console.log('[CONFIG] All critical environment variables validated.');
}
