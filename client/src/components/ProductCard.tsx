/* ============================================================
   BLISSFUL — Product Card Component
   Design: Premium minimal — real photography, calm hover, no gimmicks
   Philosophy: Let the product speak. Calm. Expensive. Intentional.
   ============================================================ */

import { useState, useCallback } from 'react';
import { Heart, Ruler } from 'lucide-react';
import { toast } from 'sonner';
import type { Product } from '../lib/products';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, size: string, color: string) => void;
  onToggleWishlist: (productId: string) => void;
  isWishlisted: boolean;
}

export default function ProductCard({ product, onAddToCart, onToggleWishlist, isWishlisted }: ProductCardProps) {
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || '');
  const [showSizing, setShowSizing] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Get current image based on selected color
  const currentImage = product.colors.find(c => c.name === selectedColor)?.image || product.image;

  const handleAddToCart = useCallback(() => {
    if (!selectedSize) {
      toast.error('Select a size to continue', {
        style: { background: '#0D0D0D', border: '1px solid rgba(201,168,76,0.3)', color: '#F2EDE4' },
      });
      return;
    }
    onAddToCart(product, selectedSize, selectedColor);
    toast.success(`Added to bag`, {
      description: `${product.name} — ${selectedSize} / ${selectedColor}`,
      style: { background: '#0D0D0D', border: '1px solid rgba(201,168,76,0.5)', color: '#F2EDE4' },
    });
  }, [selectedSize, selectedColor, product, onAddToCart]);

  return (
    <div
      className="group relative bg-[#0A0A0A] overflow-hidden"
      style={{
        transition: 'box-shadow 0.4s ease',
        boxShadow: isHovered ? '0 12px 48px rgba(0,0,0,0.6)' : '0 2px 16px rgba(0,0,0,0.3)',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Badge */}
      {product.badge && (
        <div className="absolute top-3 left-3 z-20 bg-[#C9A84C] text-[#080808] font-condensed font-bold text-[10px] tracking-[0.15em] px-2 py-1 uppercase">
          {product.badge}
        </div>
      )}

      {/* Wishlist button */}
      <button
        onClick={(e) => { e.stopPropagation(); onToggleWishlist(product.id); }}
        className="absolute top-3 right-3 z-20 w-8 h-8 flex items-center justify-center bg-[#080808]/70 backdrop-blur-sm transition-all duration-300 hover:bg-[#080808]"
        aria-label="Toggle wishlist"
      >
        <Heart
          size={13}
          strokeWidth={1.5}
          className={`transition-all duration-300 ${isWishlisted ? 'fill-[#C9A84C] text-[#C9A84C]' : 'text-[#F2EDE4]/50 group-hover:text-[#F2EDE4]/80'}`}
        />
      </button>

      {/* Product Image — subtle zoom only */}
      <div className="relative aspect-[3/4] overflow-hidden bg-[#0A0A0A]">
        <img
          src={currentImage}
          alt={product.name}
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out"
          style={{ transform: isHovered ? 'scale(1.04)' : 'scale(1)' }}
          loading="lazy"
        />
        {/* Subtle bottom gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/70 via-transparent to-transparent" />
      </div>

      {/* Product Info */}
      <div className="p-4 pt-3">
        {/* Name & Price */}
        <div className="flex items-baseline justify-between mb-3">
          <h3 className="font-display font-semibold text-[#F2EDE4] text-sm leading-tight">{product.name}</h3>
          <p className="font-condensed text-[#C9A84C] font-bold text-base tracking-wide ml-2 shrink-0">${product.price}</p>
        </div>

        {/* Color swatches — switch image on click */}
        {product.colors.length > 1 && (
          <div className="flex gap-2 mb-3">
            {product.colors.map((color) => (
              <button
                key={color.name}
                onClick={() => setSelectedColor(color.name)}
                className="relative w-4 h-4 rounded-full transition-all duration-200 hover:scale-110"
                style={{
                  background: color.hex,
                  boxShadow: selectedColor === color.name
                    ? `0 0 0 1px #C9A84C, 0 0 0 3px #0A0A0A`
                    : 'none',
                  transform: selectedColor === color.name ? 'scale(1.15)' : undefined,
                }}
                title={color.name}
                aria-label={color.name}
              />
            ))}
          </div>
        )}

        {/* Size selector */}
        <div id={`sizes-${product.id}`} className="flex gap-1.5 mb-3">
          {product.sizes.map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size === selectedSize ? '' : size)}
              className={`size-btn w-9 h-9 text-xs font-condensed font-bold tracking-widest transition-all duration-200 ${
                selectedSize === size ? 'selected' : ''
              }`}
            >
              {size}
            </button>
          ))}
        </div>

        {/* Add to bag */}
        <button
          onClick={handleAddToCart}
          className="w-full py-2.5 bg-[#F2EDE4] text-[#080808] font-condensed font-bold text-xs tracking-[0.2em] uppercase transition-all duration-300 hover:bg-[#C9A84C] active:scale-[0.98]"
        >
          ADD TO BAG
        </button>

        {/* Sizing chart toggle */}
        <button
          onClick={() => setShowSizing(!showSizing)}
          className="flex items-center gap-1.5 mt-2.5 text-[#F2EDE4]/30 hover:text-[#C9A84C] transition-colors duration-200 text-[10px] font-condensed tracking-widest uppercase"
        >
          <Ruler size={10} />
          {showSizing ? 'HIDE SIZING' : 'SIZING CHART'}
        </button>

        {/* Sizing chart */}
        {showSizing && (
          <div className="mt-3 pt-3 border-t border-[#1A1A1A]">
            <table className="w-full text-[10px] font-condensed text-[#F2EDE4]/50">
              <thead>
                <tr className="text-[#C9A84C]/70">
                  <th className="text-left pb-1.5 font-semibold tracking-widest">SIZE</th>
                  <th className="text-left pb-1.5 font-semibold tracking-widest">WAIST</th>
                  <th className="text-left pb-1.5 font-semibold tracking-widest">HIP</th>
                  <th className="text-left pb-1.5 font-semibold tracking-widest">INSEAM</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1A1A1A]">
                <tr><td className="py-1">S</td><td>28–30"</td><td>36–38"</td><td>30"</td></tr>
                <tr><td className="py-1">M</td><td>31–33"</td><td>39–41"</td><td>31"</td></tr>
                <tr><td className="py-1">L</td><td>34–36"</td><td>42–44"</td><td>32"</td></tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
