import { Metadata } from 'next';
import { CheckoutClient } from '@/components/checkout/checkout-client';

export const metadata: Metadata = {
  title: 'Checkout | Olfactory Vault',
  description: 'Complete your fragrance order.',
};

export default function CheckoutPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="pt-32 sm:pt-40 pb-16 sm:pb-24">
        <CheckoutClient />
      </div>
    </div>
  );
}
