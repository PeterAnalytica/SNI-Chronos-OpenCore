const isProduction = process.env.NODE_ENV === 'production';

export const FLW_CONFIG = {
  PUBLIC_KEY: isProduction ? process.env.FLW_LIVE_PUBLIC_KEY : process.env.FLW_TEST_PUBLIC_KEY,
  SECRET_KEY: isProduction ? process.env.FLW_LIVE_SECRET_KEY : process.env.FLW_TEST_SECRET_KEY,
  BASE_URL: "https://api.flutterwave.com/v3"
};

// SAFETY BOLT: Prevent accidental live transfers during dev
export const validateTransferEnvironment = (amount: number) => {
  if (!isProduction && amount > 5000) {
    throw new Error("SAFETY_BREACH: Large transfers are blocked in Test Mode.");
  }
};
