import { Metadata } from 'next';
import { CartClient } from '@/components/cart/cart-client';

export const metadata: Metadata = {
  title: 'Shopping Cart | Olfactory Vault',
  description: 'Review and manage your fragrance selections before checkout.',
};

export default function CartPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="pt-32 sm:pt-40 pb-16 sm:pb-24">
        <CartClient />
      </div>
    </div>
  );
}
