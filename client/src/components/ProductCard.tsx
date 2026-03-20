/* ============================================================
   BLISSFUL — Product Card Component
   Design: Dark card with 3D tilt, image zoom, size selector
   Philosophy: Product as sacred object — reveal through interaction
   ============================================================ */

import { useState, useRef, useCallback } from 'react';
import { Heart, Info, Ruler } from 'lucide-react';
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
  const [showInfo, setShowInfo] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef({ x: 0, y: 0 });

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    tiltRef.current = { x, y };
    card.style.transform = `perspective(1000px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateZ(10px)`;
    card.style.boxShadow = `${-x * 15}px ${y * 15}px 40px rgba(0,0,0,0.6), 0 0 30px rgba(201,168,76,0.08)`;
  }, []);

  const handleMouseLeave = useCallback(() => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) translateZ(0px)';
    card.style.boxShadow = '0 4px 24px rgba(0,0,0,0.4)';
  }, []);

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast.error('Please select a size', {
        description: 'Choose S, M, or L to continue.',
        style: { background: '#0D0D0D', border: '1px solid rgba(201,168,76,0.3)', color: '#F2EDE4' },
      });
      // Shake the size buttons
      const sizeRow = document.getElementById(`sizes-${product.id}`);
      if (sizeRow) {
        sizeRow.classList.add('animate-bounce');
        setTimeout(() => sizeRow.classList.remove('animate-bounce'), 600);
      }
      return;
    }
    onAddToCart(product, selectedSize, selectedColor);
    toast.success(`Added to bag`, {
      description: `${product.name} — ${selectedSize} / ${selectedColor}`,
      style: { background: '#0D0D0D', border: '1px solid rgba(201,168,76,0.5)', color: '#F2EDE4' },
    });
  };

  return (
    <div
      ref={cardRef}
      className="product-card group relative bg-[#0D0D0D] border border-[#1A1A1A] hover:border-[#C9A84C]/20 overflow-hidden"
      style={{
        transition: 'transform 0.15s ease-out, box-shadow 0.3s ease, border-color 0.3s ease',
        boxShadow: '0 4px 24px rgba(0,0,0,0.4)',
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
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
        className="absolute top-3 right-3 z-20 w-8 h-8 flex items-center justify-center rounded-full bg-[#080808]/80 backdrop-blur-sm transition-all duration-300 hover:bg-[#C9A84C]/20"
      >
        <Heart
          size={14}
          strokeWidth={1.5}
          className={`transition-all duration-300 ${isWishlisted ? 'fill-[#C9A84C] text-[#C9A84C]' : 'text-[#F2EDE4]/60'}`}
        />
      </button>

      {/* Product Image */}
      <div className="img-zoom relative aspect-[3/4] overflow-hidden bg-[#0A0A0A]">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover object-center"
          loading="lazy"
        />
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
      </div>

      {/* Product Info */}
      <div className="p-4">
        {/* Name & Price */}
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="font-display font-semibold text-[#F2EDE4] text-sm leading-tight">{product.name}</h3>
            <p className="font-condensed text-[#C9A84C] font-bold text-base mt-0.5 tracking-wide">${product.price}</p>
          </div>
        </div>

        {/* Color swatches */}
        {product.colors.length > 1 && (
          <div className="flex gap-1.5 mb-3">
            {product.colors.map((color) => (
              <button
                key={color.name}
                onClick={() => setSelectedColor(color.name)}
                className={`w-4 h-4 rounded-full transition-all duration-200 ${
                  selectedColor === color.name
                    ? 'ring-1 ring-[#C9A84C] ring-offset-1 ring-offset-[#0D0D0D] scale-125'
                    : 'hover:scale-110'
                }`}
                style={{ background: color.hex }}
                title={color.name}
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

        {/* Action buttons */}
        <div className="flex gap-2">
          <button
            onClick={handleAddToCart}
            className="btn-liquid flex-1 py-2.5 bg-[#F2EDE4] text-[#080808] font-condensed font-bold text-xs tracking-[0.2em] uppercase transition-all duration-300 hover:bg-[#C9A84C] active:scale-95"
          >
            ADD TO BAG
          </button>
        </div>

        {/* Info & Sizing links */}
        <div className="flex gap-4 mt-2.5">
          <button
            onClick={() => setShowInfo(!showInfo)}
            className="flex items-center gap-1 text-[#F2EDE4]/40 hover:text-[#C9A84C] transition-colors duration-200 text-[10px] font-condensed tracking-widest uppercase"
          >
            <Info size={10} /> INFO
          </button>
          <button
            onClick={() => setShowSizing(!showSizing)}
            className="flex items-center gap-1 text-[#F2EDE4]/40 hover:text-[#C9A84C] transition-colors duration-200 text-[10px] font-condensed tracking-widest uppercase"
          >
            <Ruler size={10} /> SIZING CHART
          </button>
        </div>

        {/* Info panel */}
        {showInfo && (
          <div className="mt-3 pt-3 border-t border-[#1A1A1A]">
            <p className="text-[#D4C5A9]/70 text-xs font-body leading-relaxed">{product.description}</p>
          </div>
        )}

        {/* Sizing chart */}
        {showSizing && (
          <div className="mt-3 pt-3 border-t border-[#1A1A1A]">
            <table className="w-full text-[10px] font-condensed text-[#F2EDE4]/60">
              <thead>
                <tr className="text-[#C9A84C]/80">
                  <th className="text-left pb-1 font-semibold tracking-widest">SIZE</th>
                  <th className="text-left pb-1 font-semibold tracking-widest">WAIST</th>
                  <th className="text-left pb-1 font-semibold tracking-widest">HIP</th>
                  <th className="text-left pb-1 font-semibold tracking-widest">INSEAM</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className="py-0.5">S</td><td>28–30"</td><td>36–38"</td><td>30"</td></tr>
                <tr><td className="py-0.5">M</td><td>31–33"</td><td>39–41"</td><td>31"</td></tr>
                <tr><td className="py-0.5">L</td><td>34–36"</td><td>42–44"</td><td>32"</td></tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
