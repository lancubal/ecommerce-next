'use server';

import { stripe } from '@/lib/stripe';
import { getProduct } from '@/lib/cms';
import { redirect } from 'next/navigation';

export async function createCheckoutSession(formData: FormData) {
  const productId = formData.get('productId') as string;
  const product = await getProduct(productId);

  if (!product) {
    throw new Error('Product not found');
  }

  // MOCK MODE: If no Stripe key is present, simulate a transaction
  const hasStripeKey = process.env.STRIPE_SECRET_KEY && !process.env.STRIPE_SECRET_KEY.includes('sk_test_mock');
  
  if (!hasStripeKey) {
    console.log('⚠️ Mocking checkout for:', product.name);
    // Simulate network delay
    await new Promise(r => setTimeout(r, 1500));
    // Redirect to success page
    redirect('/success?mock=true');
    return;
  }

  // REAL STRIPE MODE
  const origin = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';

  try {
    const session = await stripe.checkout.sessions.create({
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: product.name,
              description: product.description,
              images: [product.image],
            },
            unit_amount: product.price,
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${origin}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/?canceled=true`,
    });

    if (session.url) {
      redirect(session.url);
    }
  } catch (error) {
    console.error("Stripe Error:", error);
    throw new Error("Payment initialization failed");
  }
}