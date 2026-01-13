import Stripe from 'stripe';

const apiKey = process.env.STRIPE_SECRET_KEY;

let stripeInstance: Stripe;

if (!apiKey || apiKey.includes('sk_test_...')) {
  console.warn('⚠️  STRIPE_SECRET_KEY is missing or invalid. Payments will not work.');
  // Create a proxy to throw errors only when methods are actually called
  stripeInstance = new Proxy({} as Stripe, {
    get: () => () => {
      throw new Error('Stripe is not configured. Please set STRIPE_SECRET_KEY in .env.local');
    },
  });
} else {
  stripeInstance = new Stripe(apiKey, {
    apiVersion: '2025-01-27.acacia' as any,
    typescript: true,
  });
}

export const stripe = stripeInstance;
