'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { useCartStore } from '@/lib/store/cart-store';
import { Button } from '@/components/ui/button';
import { Trash2, Plus, Minus } from 'lucide-react';
import { useRouter } from 'next/navigation';

export function CartClient() {
  const router = useRouter();
  const { items, removeItem, updateQuantity, getTotalPrice, getTotalItems, clearCart } =
    useCartStore();

  const totalPrice = getTotalPrice();
  const totalItems = getTotalItems();
  const tax = Math.round(totalPrice * 0.17);
  const shipping = items.length > 0 ? 200 : 0;
  const grand = totalPrice + tax + shipping;

  if (items.length === 0) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <h1 className="font-serif text-4xl sm:text-5xl font-light text-foreground">
            Shopping Cart
          </h1>
          <p className="text-muted-foreground">Your cart is currently empty</p>
        </motion.div>

        {/* Empty State */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-center py-16 sm:py-24 space-y-6"
        >
          <p className="text-lg text-muted-foreground">Discover our curated collection of premium fragrances</p>
          <Link href="/catalog">
            <Button className="bg-accent hover:bg-accent/90 text-primary-foreground px-8 py-3 rounded-lg font-medium">
              Continue Shopping
            </Button>
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-8"
      >
        {/* Header */}
        <div className="space-y-2">
          <h1 className="font-serif text-4xl sm:text-5xl font-light text-foreground">
            Shopping Cart
          </h1>
          <p className="text-muted-foreground">
            {totalItems} {totalItems === 1 ? 'item' : 'items'} in your cart
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="border border-border rounded-lg p-4 sm:p-6 flex gap-4 sm:gap-6"
              >
                {/* Image */}
                <div className="relative w-20 h-20 sm:w-28 sm:h-28 flex-shrink-0 rounded-lg overflow-hidden bg-secondary">
                  {item.image && (
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 80px, 112px"
                    />
                  )}
                </div>

                {/* Details */}
                <div className="flex-1 space-y-2">
                  <Link href={`/fragrance/${item.slug}`} className="hover:text-accent transition-colors">
                    <h3 className="font-semibold text-sm sm:text-base text-foreground group-hover:text-accent">
                      {item.brand} - {item.name}
                    </h3>
                  </Link>
                  <p className="text-xs sm:text-sm text-muted-foreground">{item.volume}</p>
                  {item.bottleUpgrade && (
                    <p className="text-xs text-accent">Premium Bottle Upgrade</p>
                  )}

                  {/* Price and Quantity */}
                  <div className="pt-2 flex items-center justify-between">
                    <div>
                      <p className="text-xs sm:text-sm text-muted-foreground">Unit Price</p>
                      <p className="font-semibold text-accent">Rs. {item.price.toLocaleString()}</p>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2 border border-border rounded-lg p-1">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-1 hover:text-accent transition-colors"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-1 hover:text-accent transition-colors"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Remove Button */}
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => removeItem(item.id)}
                  className="p-2 text-muted-foreground hover:text-destructive transition-colors flex-shrink-0"
                >
                  <Trash2 className="h-5 w-5" />
                </motion.button>
              </motion.div>
            ))}
          </div>

          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-1 border border-border rounded-lg p-6 h-fit space-y-6 sticky top-24"
          >
            <h2 className="font-serif text-xl font-light text-foreground">Order Summary</h2>

            <div className="space-y-3 border-b border-border pb-4">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium text-foreground">Rs. {totalPrice.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Tax (17%)</span>
                <span className="font-medium text-foreground">Rs. {tax.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Shipping</span>
                <span className="font-medium text-foreground">Rs. {shipping.toLocaleString()}</span>
              </div>
            </div>

            <div className="flex justify-between text-lg">
              <span className="font-semibold text-foreground">Grand Total</span>
              <span className="font-serif text-xl font-semibold text-accent">Rs. {grand.toLocaleString()}</span>
            </div>

            <Link href="/checkout" className="w-full block">
              <Button className="w-full bg-accent hover:bg-accent/90 text-primary-foreground py-3 rounded-lg font-medium transition-all">
                Proceed to Checkout
              </Button>
            </Link>

            <Link href="/catalog" className="w-full block">
              <Button
                variant="outline"
                className="w-full border-border hover:bg-secondary text-foreground py-3 rounded-lg font-medium"
              >
                Continue Shopping
              </Button>
            </Link>

            <button
              onClick={() => clearCart()}
              className="w-full text-sm text-destructive hover:text-destructive/80 transition-colors py-2"
            >
              Clear Cart
            </button>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
