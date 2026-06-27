'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useCartStore } from '@/lib/store/cart-store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ArrowLeft, MessageCircle, ShieldCheck } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { generateWhatsAppOrderMessage } from '@/lib/utils/order-message';

export function CheckoutClient() {
  const router = useRouter();
  const { items, getTotalPrice } = useCartStore();

  const [step, setStep] = useState<'shipping' | 'summary'>('shipping');
  const [isProcessing, setIsProcessing] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    province: '',
    notes: '',
  });

  const totalPrice = getTotalPrice();

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-4"
        >
          <h1 className="font-serif text-4xl sm:text-5xl font-light text-foreground">
            Your Cart is Empty
          </h1>
          <p className="text-muted-foreground">Add items to proceed with checkout</p>
          <Link href="/catalog">
            <Button className="bg-accent hover:bg-accent/90 text-primary-foreground">
              Continue Shopping
            </Button>
          </Link>
        </motion.div>
      </div>
    );
  }

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phone || !formData.address || !formData.city || !formData.province) {
      toast.error('Please fill in all required fields');
      return;
    }
    setStep('summary');
  };

  const handleWhatsAppCheckout = () => {
    if (!formData.fullName || !formData.phone || !formData.address || !formData.city || !formData.province) {
      toast.error('Please complete your shipping details');
      return;
    }

    setIsProcessing(true);
    try {
      const message = generateWhatsAppOrderMessage(items, formData, totalPrice);
      const encodedMessage = encodeURIComponent(message);
      const whatsappUrl = `https://wa.me/923394015167?text=${encodedMessage}`;
      window.open(whatsappUrl, '_blank');
      toast.success('Opening WhatsApp. Please share your order details.');
    } catch (error) {
      toast.error('Failed to open WhatsApp');
    } finally {
      setIsProcessing(false);
    }
  };

  // Summary step
  if (step === 'summary') {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setStep('shipping')}
            className="p-2 hover:bg-secondary rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="font-serif text-3xl sm:text-4xl font-light text-foreground">Order Summary</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Items */}
          <div className="lg:col-span-2 space-y-6">
            {/* Order Items */}
            <div className="border border-border rounded-lg p-6 sm:p-8 space-y-4">
              <h2 className="font-serif text-2xl font-light text-foreground">Items ({items.length})</h2>
              <div className="space-y-4">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between items-start pb-4 border-b border-border last:border-b-0"
                  >
                    <div>
                      <p className="font-semibold text-foreground">{item.brand} {item.name}</p>
                      <p className="text-sm text-muted-foreground">{item.volume}</p>
                      {item.bottleUpgrade && (
                        <p className="text-xs text-accent">Premium Bottle Upgrade</p>
                      )}
                      <p className="text-sm text-muted-foreground mt-1">Qty: {item.quantity}</p>
                    </div>
                    <p className="font-semibold">Rs. {(item.price * item.quantity).toLocaleString()}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Shipping Details */}
            <div className="border border-border rounded-lg p-6 sm:p-8 space-y-4">
              <h2 className="font-serif text-2xl font-light text-foreground">Shipping Details</h2>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-muted-foreground">Name</p>
                  <p className="text-foreground font-medium">{formData.fullName}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Phone</p>
                  <p className="text-foreground font-medium">{formData.phone}</p>
                </div>
                {formData.email && (
                  <div>
                    <p className="text-muted-foreground">Email</p>
                    <p className="text-foreground font-medium">{formData.email}</p>
                  </div>
                )}
                <div>
                  <p className="text-muted-foreground">Address</p>
                  <p className="text-foreground font-medium">
                    {formData.address}
                    <br />
                    {formData.city}, {formData.province}
                  </p>
                </div>
              </div>
            </div>

            {/* Trust Panel */}
            <div className="bg-accent/5 border border-accent/20 rounded-lg p-4 sm:p-6 space-y-3">
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-foreground mb-2">Why Customers Trust Olfactory Vault</p>
                  <ul className="text-sm space-y-1 text-muted-foreground">
                    <li>✓ Authentic Fragrances</li>
                    <li>✓ Secure Packaging</li>
                    <li>✓ Fast WhatsApp Support</li>
                    <li>✓ Nationwide Delivery</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar - Order Total & CTA */}
          <div className="space-y-6">
            <div className="border border-border rounded-lg p-6 sm:p-8 space-y-4 sticky top-32">
              <h3 className="font-serif text-xl font-light text-foreground">Order Total</h3>

              <div className="space-y-2 text-sm border-b border-border pb-4">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium">Rs. {totalPrice.toLocaleString()}</span>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs text-muted-foreground">
                  Shipping charges will be confirmed via WhatsApp based on your delivery location.
                </p>
                <p className="text-xs text-muted-foreground">
                  Estimated delivery: 3-4 working days
                </p>
              </div>

              <motion.button
                onClick={handleWhatsAppCheckout}
                disabled={isProcessing}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-accent hover:bg-accent/90 disabled:bg-accent/50 text-primary-foreground font-semibold py-3 rounded-lg flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                {isProcessing ? 'Opening WhatsApp...' : 'Place Order via WhatsApp'}
              </motion.button>

              <p className="text-xs text-center text-muted-foreground">
                Safe. Secure. Simple.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Shipping form step
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-8"
      >
        {/* Header */}
        <div className="space-y-2">
          <h1 className="font-serif text-4xl sm:text-5xl font-light text-foreground">Checkout</h1>
          <p className="text-muted-foreground">Step 1: Shipping Information</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Shipping Form */}
          <div className="lg:col-span-2 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="border border-border rounded-lg p-6 sm:p-8 space-y-6"
            >
              <h2 className="font-serif text-2xl font-light text-foreground">Shipping Address</h2>

              <form onSubmit={handleShippingSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Full Name *</label>
                    <Input
                      type="text"
                      placeholder="Enter your full name"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      required
                      className="border-border rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                    <Input
                      type="email"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="border-border rounded-lg"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Phone Number *</label>
                  <Input
                    type="tel"
                    placeholder="+92 3XX XXXXXXX"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                    className="border-border rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Street Address *</label>
                  <Input
                    type="text"
                    placeholder="House number, street name"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    required
                    className="border-border rounded-lg"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">City *</label>
                    <Input
                      type="text"
                      placeholder="Karachi, Lahore, etc."
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      required
                      className="border-border rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Province *</label>
                    <Input
                      type="text"
                      placeholder="Sindh, Punjab, etc."
                      value={formData.province}
                      onChange={(e) => setFormData({ ...formData, province: e.target.value })}
                      required
                      className="border-border rounded-lg"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Order Notes (Optional)</label>
                  <textarea
                    placeholder="Any special instructions?"
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                    rows={4}
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-accent hover:bg-accent/90 text-primary-foreground py-3 font-semibold"
                >
                  Continue to Review
                </Button>
              </form>
            </motion.div>
          </div>

          {/* Order Summary Sidebar */}
          <div className="space-y-6">
            <div className="border border-border rounded-lg p-6 sm:p-8 space-y-4 sticky top-32">
              <h3 className="font-serif text-lg font-light text-foreground">Order Summary</h3>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {items.map((item) => (
                  <div key={item.id} className="text-sm flex justify-between">
                    <span className="text-muted-foreground">
                      {item.brand} ({item.volume}) x{item.quantity}
                    </span>
                    <span className="font-medium">Rs. {(item.price * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-border pt-3">
                <div className="flex justify-between font-semibold">
                  <span>Subtotal</span>
                  <span>Rs. {totalPrice.toLocaleString()}</span>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  Shipping will be calculated at the next step
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
