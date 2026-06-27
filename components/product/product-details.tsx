'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Product } from '@/lib/types';
import { VolumeSelector } from './volume-selector';
import { BottleUpgrade } from './bottle-upgrade';
import { StockStatus } from './stock-status';
import { Button } from '@/components/ui/button';
import { Heart, Share2, ShoppingBag, Zap, Check, ShieldCheck } from 'lucide-react';
import { useCartStore } from '@/lib/store/cart-store';
import { toast } from 'sonner';
import { TrustBadges } from '@/components/trust/trust-badges';

interface ProductDetailsProps {
  product: Product;
}

export function ProductDetails({ product }: ProductDetailsProps) {
  const [selectedSize, setSelectedSize] = useState(
    Object.keys(product.sizes)[0] || '10ml'
  );
  const [bottleType, setBottleType] = useState<'standard' | 'premium'>('standard');
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  
  const { addItem } = useCartStore();

  const currentPrice = product.sizes[selectedSize]?.price || 0;
  const upgradePrice = bottleType === 'premium' && ['5ml', '10ml'].includes(selectedSize) ? 199 : 0;
  const totalPrice = currentPrice + upgradePrice;
  const finalPrice = totalPrice * quantity;

  const handleAddToCart = async () => {
    try {
      setIsAddingToCart(true);
      const cartId = `${product.id}-${selectedSize}-${bottleType}-${Date.now()}`;
      
      addItem({
        id: cartId,
        productId: product.id,
        slug: product.slug,
        name: product.name,
        brand: product.brand,
        price: currentPrice,
        volume: selectedSize,
        quantity,
        bottleUpgrade: bottleType === 'premium',
        image: product.images[0] || '',
      });
      
      toast.success(`Added ${quantity} × ${product.name} (${selectedSize}) to cart`);
    } catch (error) {
      toast.error('Failed to add to cart');
    } finally {
      setIsAddingToCart(false);
    }
  };

  return (
    <div className="w-full bg-background px-4 sm:px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12">
        {/* Gallery */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-4"
        >
          {/* Main Image */}
          <div className="relative aspect-square bg-secondary rounded-lg overflow-hidden">
            {product.images[selectedImage] ? (
              <Image
                src={product.images[selectedImage]}
                alt={product.name}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-muted">
                <span className="text-muted-foreground">No image available</span>
              </div>
            )}
          </div>

          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-2 sm:gap-3">
              {product.images.map((img, idx) => (
                <motion.button
                  key={idx}
                  whileHover={{ scale: 1.05 }}
                  onClick={() => setSelectedImage(idx)}
                  className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                    selectedImage === idx ? 'border-accent' : 'border-border'
                  }`}
                >
                  <Image
                    src={img}
                    alt={`${product.name} ${idx + 1}`}
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                </motion.button>
              ))}
            </div>
          )}
        </motion.div>

        {/* Details */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6 sm:space-y-8"
        >
          {/* Header */}
          <div className="space-y-3 sm:space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs sm:text-sm tracking-wider uppercase text-muted-foreground">
                  {product.brand}
                </p>
                <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-light text-foreground mt-2">
                  {product.name}
                </h1>
              </div>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsWishlisted(!isWishlisted)}
                className="p-2 sm:p-3 rounded-lg hover:bg-secondary transition-colors flex-shrink-0"
              >
                <Heart
                  className={`h-5 sm:h-6 w-5 sm:w-6 ${
                    isWishlisted
                      ? 'fill-red-500 text-red-500'
                      : 'text-muted-foreground hover:text-red-500'
                  }`}
                />
              </motion.button>
            </div>

            {/* Stock Status */}
            <StockStatus status={product.availability} />

            {/* Category & Gender */}
            <div className="flex gap-2 flex-wrap">
              <span className="text-xs sm:text-sm px-2 sm:px-3 py-1 sm:py-1.5 rounded bg-secondary text-muted-foreground">
                {product.category}
              </span>
              {product.gender && (
                <span className="text-xs sm:text-sm px-2 sm:px-3 py-1 sm:py-1.5 rounded bg-secondary text-muted-foreground">
                  {product.gender}
                </span>
              )}
            </div>
          </div>

          {/* Volume Selector */}
          <VolumeSelector
            sizes={product.sizes}
            selectedSize={selectedSize}
            onSizeChange={setSelectedSize}
            disabled={product.availability === 'out-of-stock'}
          />

          {/* Bottle Upgrade */}
          <BottleUpgrade
            selectedSize={selectedSize}
            bottleType={bottleType}
            onBottleTypeChange={setBottleType}
            basePrice={currentPrice}
          />

          {/* Quantity */}
          <div className="space-y-3">
            <label className="text-base sm:text-lg font-serif text-foreground block">
              Quantity
            </label>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 flex items-center justify-center border border-border rounded hover:border-accent transition-colors"
              >
                −
              </button>
              <span className="text-lg font-semibold text-foreground min-w-[2rem] text-center">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 h-10 flex items-center justify-center border border-border rounded hover:border-accent transition-colors"
              >
                +
              </button>
            </div>
          </div>

          {/* Price Summary */}
          <div className="space-y-3 p-4 sm:p-5 bg-secondary rounded-lg">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Price per unit</span>
              <span className="text-foreground">Rs. {totalPrice.toLocaleString()}</span>
            </div>
            {quantity > 1 && (
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Quantity</span>
                <span className="text-foreground">× {quantity}</span>
              </div>
            )}
            <div className="border-t border-border pt-3 flex justify-between items-end">
              <span className="text-muted-foreground">Total</span>
              <span className="font-serif text-2xl sm:text-3xl text-accent font-semibold">
                Rs. {finalPrice.toLocaleString()}
              </span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="space-y-3 sm:space-y-4 grid sm:grid-cols-2 gap-3 sm:gap-4">
            <Button
              onClick={handleAddToCart}
              disabled={product.availability === 'out-of-stock'}
              className="w-full bg-accent text-accent-foreground hover:bg-accent/90 disabled:opacity-50 h-12 sm:h-14 text-base sm:text-lg font-medium rounded flex items-center justify-center gap-2"
            >
              <ShoppingBag className="h-5 w-5" />
              Add to Cart
            </Button>

            <Button
              variant="outline"
              className="w-full border-border text-foreground hover:border-accent h-12 sm:h-14 text-base sm:text-lg font-medium rounded flex items-center justify-center gap-2"
            >
              <Share2 className="h-5 w-5" />
              Share
            </Button>
          </div>

          {/* Sticky CTA for Mobile */}
          {product.availability !== 'out-of-stock' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="fixed bottom-0 left-0 right-0 lg:hidden bg-background border-t border-border p-4 space-y-3"
            >
              <Button
                onClick={handleAddToCart}
                className="w-full bg-accent text-accent-foreground hover:bg-accent/90 h-12 text-base font-medium rounded flex items-center justify-center gap-2"
              >
                <ShoppingBag className="h-5 w-5" />
                Add to Cart - Rs. {finalPrice.toLocaleString()}
              </Button>
            </motion.div>
          )}

          {/* Description */}
          <div className="space-y-4 pt-4 sm:pt-6 border-t border-border">
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              {product.description}
            </p>

            {/* Notes */}
            {product.notes.length > 0 && (
              <div className="space-y-2">
                <h3 className="font-serif text-base sm:text-lg text-foreground">
                  Fragrance Notes
                </h3>
                <div className="flex flex-wrap gap-2">
                  {product.notes.map((note) => (
                    <span
                      key={note}
                      className="px-3 py-1.5 rounded-full bg-secondary text-sm text-muted-foreground"
                    >
                      {note}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Performance */}
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground text-xs uppercase tracking-wider">
                  Longevity
                </p>
                <p className="text-foreground font-medium">{product.longevity}</p>
              </div>
              <div>
                <p className="text-muted-foreground text-xs uppercase tracking-wider">
                  Projection
                </p>
                <p className="text-foreground font-medium">{product.projection}</p>
              </div>
              <div>
                <p className="text-muted-foreground text-xs uppercase tracking-wider">
                  Season
                </p>
                <p className="text-foreground font-medium">{product.season}</p>
              </div>
              <div>
                <p className="text-muted-foreground text-xs uppercase tracking-wider">
                  Type
                </p>
                <p className="text-foreground font-medium capitalize">
                  {product.type}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
