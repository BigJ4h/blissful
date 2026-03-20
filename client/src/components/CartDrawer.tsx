/* ============================================================
   BLISSFUL — Cart Drawer Component
   Design: Slides in from right, dark luxury feel
   Philosophy: The bag is a sacred space — reveal with ceremony
   ============================================================ */

import { X, Trash2, ShoppingBag } from 'lucide-react';
import { toast } from 'sonner';
import type { Product } from '../lib/products';

export interface CartItem {
  product: Product;
  size: string;
  color: string;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemoveItem: (productId: string, size: string, color: string) => void;
  onUpdateQuantity: (productId: string, size: string, color: string, quantity: number) => void;
}

export default function CartDrawer({ isOpen, onClose, items, onRemoveItem, onUpdateQuantity }: CartDrawerProps) {
  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm transition-opacity duration-500 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Drawer */}
      <div
        className={`fixed right-0 top-0 h-full w-full max-w-md z-[70] bg-[#0A0A0A] border-l border-[#C9A84C]/20 flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[#1A1A1A]">
          <div className="flex items-center gap-3">
            <ShoppingBag size={18} strokeWidth={1.5} className="text-[#C9A84C]" />
            <span className="font-condensed font-bold text-lg tracking-[0.1em] text-[#F2EDE4] uppercase">
              Your Bag
            </span>
            {itemCount > 0 && (
              <span className="bg-[#C9A84C] text-[#080808] font-condensed font-bold text-xs px-2 py-0.5 rounded-sm">
                {itemCount}
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="text-[#F2EDE4]/50 hover:text-[#C9A84C] transition-colors duration-300 p-1"
          >
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 p-8">
              <ShoppingBag size={48} strokeWidth={0.8} className="text-[#F2EDE4]/10" />
              <p className="font-condensed text-[#F2EDE4]/30 text-sm tracking-[0.2em] uppercase text-center">
                Your bag is empty
              </p>
              <p className="font-body text-[#F2EDE4]/20 text-xs text-center">
                Add something exclusive to get started.
              </p>
              <button
                onClick={onClose}
                className="mt-4 px-6 py-2 border border-[#C9A84C]/50 text-[#C9A84C] font-condensed text-xs tracking-[0.2em] uppercase hover:bg-[#C9A84C] hover:text-[#080808] transition-all duration-300"
              >
                SHOP NOW
              </button>
            </div>
          ) : (
            <div className="divide-y divide-[#1A1A1A]">
              {items.map((item) => (
                <div
                  key={`${item.product.id}-${item.size}-${item.color}`}
                  className="flex gap-4 p-5 group/item hover:bg-[#0D0D0D] transition-colors duration-200"
                >
                  {/* Product image */}
                  <div className="w-20 h-24 flex-shrink-0 overflow-hidden bg-[#111]">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>

                  {/* Product details */}
                  <div className="flex-1 min-w-0">
                    <h4 className="font-display font-semibold text-[#F2EDE4] text-sm leading-tight truncate">
                      {item.product.name}
                    </h4>
                    <p className="font-condensed text-[#D4C5A9]/60 text-xs mt-1 tracking-wide">
                      {item.size} / {item.color}
                    </p>
                    <p className="font-condensed text-[#C9A84C] font-bold text-sm mt-1">
                      ${item.product.price}
                    </p>

                    {/* Quantity controls */}
                    <div className="flex items-center gap-3 mt-2">
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, item.size, item.color, item.quantity - 1)}
                        className="w-6 h-6 border border-[#2A2A2A] text-[#F2EDE4]/60 hover:border-[#C9A84C] hover:text-[#C9A84C] transition-all duration-200 text-sm font-condensed flex items-center justify-center"
                      >
                        −
                      </button>
                      <span className="font-condensed text-[#F2EDE4] text-sm w-4 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, item.size, item.color, item.quantity + 1)}
                        className="w-6 h-6 border border-[#2A2A2A] text-[#F2EDE4]/60 hover:border-[#C9A84C] hover:text-[#C9A84C] transition-all duration-200 text-sm font-condensed flex items-center justify-center"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Remove button */}
                  <button
                    onClick={() => onRemoveItem(item.product.id, item.size, item.color)}
                    className="self-start text-[#F2EDE4]/20 hover:text-red-400 transition-colors duration-200 opacity-0 group-hover/item:opacity-100 p-1"
                  >
                    <Trash2 size={14} strokeWidth={1.5} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-[#1A1A1A] p-6 space-y-4">
            {/* Subtotal */}
            <div className="flex justify-between items-center">
              <span className="font-condensed text-[#F2EDE4]/50 text-sm tracking-widest uppercase">Subtotal</span>
              <span className="font-display font-bold text-[#F2EDE4] text-lg">${total.toFixed(2)}</span>
            </div>

            {/* Gold divider */}
            <div className="gold-divider" />

            {/* Checkout button */}
            <button
              className="btn-liquid w-full py-4 bg-[#C9A84C] text-[#080808] font-condensed font-bold text-sm tracking-[0.25em] uppercase transition-all duration-300 hover:bg-[#E8C96A] active:scale-[0.98]"
              onClick={() => {
                toast('Checkout coming soon', {
                  description: 'Full payment processing launching with the next drop.',
                  style: { background: '#0D0D0D', border: '1px solid rgba(201,168,76,0.3)', color: '#F2EDE4' },
                });
              }}
            >
              CHECKOUT — ${total.toFixed(2)}
            </button>

            <p className="text-center font-body text-[#F2EDE4]/20 text-[10px] tracking-wide">
              Free shipping on orders over $150
            </p>
          </div>
        )}
      </div>
    </>
  );
}
