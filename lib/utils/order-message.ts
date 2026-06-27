import { CartItem } from '@/lib/store/cart-store';

export interface CheckoutFormData {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  province: string;
  notes?: string;
}

export function generateWhatsAppOrderMessage(
  items: CartItem[],
  formData: CheckoutFormData,
  subtotal: number
): string {
  const orderItems = items
    .map(
      (item) =>
        `• ${item.brand} ${item.name}\n  Volume: ${item.volume} | Quantity: ${item.quantity}${item.bottleUpgrade ? ' | Premium Bottle: Yes' : ''}\n  Price: Rs. ${item.price * item.quantity}`
    )
    .join('\n\n');

  const message = `Hello! I'd like to place an order with Olfactory Vault.

*Customer Details:*
Name: ${formData.fullName}
Phone: ${formData.phone}
Email: ${formData.email}

*Delivery Address:*
${formData.address}
${formData.city}, ${formData.province}

*Order Details:*
${orderItems}

*Order Summary:*
Subtotal: Rs. ${subtotal}
Shipping: To be confirmed based on location
Delivery Time: 3-4 working days

${formData.notes ? `*Notes:* ${formData.notes}\n` : ''}
Please confirm availability and shipping charges.`;

  return message;
}

export function generateWhatsAppRecommendationMessage(): string {
  return `Hello! I'm looking for a fragrance recommendation. My budget is Rs. _____. I'm looking for a fragrance for ______ and usually enjoy ______ style fragrances.`;
}
