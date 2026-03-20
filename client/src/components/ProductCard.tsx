/* ============================================================
   BLISSFUL — Product Card Component
   Palette: #f5f5f5 bg, #212529 text, #212529 gold
   Design: Premium minimal — real photography, calm hover, no gimmicks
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

  const currentImage = product.colors.find(c => c.name === selectedColor)?.image || product.image;

  const toastStyle = { background: '#fff', border: '1px solid #e0e0e0', color: '#212529' };
  const toastStyleGold = { background: '#fff', border: '1px solid rgba(201,168,76,0.5)', color: '#212529' };

  const handleAddToCart = useCallback(() => {
    if (!selectedSize) {
      toast.error('Select a size to continue', { style: toastStyle });
      return;
    }
    onAddToCart(product, selectedSize, selectedColor);
    toast.success(`Added to bag`, {
      description: `${product.name} — ${selectedSize} / ${selectedColor}`,
      style: toastStyleGold,
    });
  }, [selectedSize, selectedColor, product, onAddToCart]);

  return (
    <div
      className="group relative bg-[#eeeeee] overflow-hidden"
      style={{
        transition: 'box-shadow 0.4s ease',
        boxShadow: isHovered
          ? '0 8px 32px rgba(33,37,41,0.12)'
          : '0 1px 6px rgba(33,37,41,0.06)',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Badge */}
      {product.badge && (
        <div className="absolute top-3 left-3 z-20 bg-[#212529] text-[#f5f5f5] font-condensed font-bold text-[10px] tracking-[0.15em] px-2 py-1 uppercase">
          {product.badge}
        </div>
      )}

      {/* Wishlist button */}
      <button
        onClick={(e) => { e.stopPropagation(); onToggleWishlist(product.id); }}
        className="absolute top-3 right-3 z-20 w-8 h-8 flex items-center justify-center bg-[#f5f5f5]/80 backdrop-blur-sm transition-all duration-300 hover:bg-[#f5f5f5]"
        aria-label="Toggle wishlist"
      >
        <Heart
          size={13}
          strokeWidth={1.5}
          className={`transition-all duration-300 ${isWishlisted ? 'fill-[#212529] text-[#212529]' : 'text-[#212529]/40 group-hover:text-[#212529]/70'}`}
        />
      </button>

      {/* Product Image */}
      <div className="relative aspect-[3/4] overflow-hidden bg-[#e8e8e8]">
        <img
          src={currentImage}
          alt={product.name}
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out"
          style={{ transform: isHovered ? 'scale(1.04)' : 'scale(1)' }}
          loading="lazy"
        />
        {/* Very subtle bottom gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#eeeeee]/50 via-transparent to-transparent" />
      </div>

      {/* Product Info */}
      <div className="p-4 pt-3 bg-[#f5f5f5]">
        {/* Name & Price */}
        <div className="flex items-baseline justify-between mb-3">
          <h3 className="font-condensed font-bold text-[#212529] text-sm leading-tight tracking-wide uppercase">{product.name}</h3>
          <p className="font-condensed text-[#212529] font-bold text-base tracking-wide ml-2 shrink-0">${product.price}</p>
        </div>

        {/* Color swatches */}
        {product.colors.length > 1 && (
          <div className="flex gap-2 mb-3">
            {product.colors.map((color) => (
              <button
                key={color.name}
                onClick={() => setSelectedColor(color.name)}
                className="relative w-4 h-4 rounded-full transition-all duration-200 hover:scale-110"
                style={{
                  background: color.hex,
                  border: selectedColor === color.name ? '2px solid #212529' : '1px solid #ccc',
                  transform: selectedColor === color.name ? 'scale(1.15)' : undefined,
                }}
                title={color.name}
                aria-label={color.name}
              />
            ))}
          </div>
        )}

        {/* Size selector */}
        <div className="flex gap-1.5 mb-3">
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
          className="w-full py-2.5 bg-[#212529] text-[#f5f5f5] font-condensed font-bold text-xs tracking-[0.2em] uppercase transition-all duration-300 hover:bg-[#212529] hover:text-[#212529] active:scale-[0.98]"
        >
          ADD TO BAG
        </button>

        {/* Sizing chart toggle */}
        <button
          onClick={() => setShowSizing(!showSizing)}
          className="flex items-center gap-1.5 mt-2.5 text-[#212529]/30 hover:text-[#212529] transition-colors duration-200 text-[10px] font-condensed tracking-widest uppercase"
        >
          <Ruler size={10} />
          {showSizing ? 'HIDE SIZING' : 'SIZING CHART'}
        </button>

        {/* Sizing chart */}
        {showSizing && (
          <div className="mt-3 pt-3 border-t border-[#e0e0e0]">
            <table className="w-full text-[10px] font-condensed text-[#212529]/50">
              <thead>
                <tr className="text-[#212529]">
                  <th className="text-left pb-1.5 font-semibold tracking-widest">SIZE</th>
                  <th className="text-left pb-1.5 font-semibold tracking-widest">WAIST</th>
                  <th className="text-left pb-1.5 font-semibold tracking-widest">HIP</th>
                  <th className="text-left pb-1.5 font-semibold tracking-widest">INSEAM</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e8e8e8]">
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
