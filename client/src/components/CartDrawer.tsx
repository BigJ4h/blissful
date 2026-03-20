/* ============================================================
   BLISSFUL — Cart Drawer Component
   Palette: #f5f5f5 bg, #212529 text, #212529 gold
   Design: Slides in from right, clean light luxury feel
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

  const toastStyle = { background: '#fff', border: '1px solid rgba(201,168,76,0.4)', color: '#212529' };

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-[60] bg-[#212529]/25 backdrop-blur-sm transition-opacity duration-500 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Drawer */}
      <div
        className={`fixed right-0 top-0 h-full w-full max-w-md z-[70] bg-[#f5f5f5] border-l border-[#e0e0e0] flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[#e8e8e8]">
          <div className="flex items-center gap-3">
            <ShoppingBag size={18} strokeWidth={1.5} className="text-[#212529]" />
            <span className="font-condensed font-bold text-lg tracking-[0.1em] text-[#212529] uppercase">
              Your Bag
            </span>
            {itemCount > 0 && (
              <span className="bg-[#212529] text-[#f5f5f5] font-condensed font-bold text-xs px-2 py-0.5 rounded-sm">
                {itemCount}
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="text-[#212529]/40 hover:text-[#212529] transition-colors duration-300 p-1"
          >
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 p-8">
              <ShoppingBag size={48} strokeWidth={0.8} className="text-[#212529]/10" />
              <p className="font-condensed text-[#212529]/30 text-sm tracking-[0.2em] uppercase text-center">
                Your bag is empty
              </p>
              <p className="font-body text-[#212529]/25 text-xs text-center">
                Add something exclusive to get started.
              </p>
              <button
                onClick={onClose}
                className="mt-4 px-6 py-2 border border-[#212529] text-[#212529] font-condensed text-xs tracking-[0.2em] uppercase hover:bg-[#212529] hover:text-[#f5f5f5] transition-all duration-300"
              >
                SHOP NOW
              </button>
            </div>
          ) : (
            <div className="divide-y divide-[#e8e8e8]">
              {items.map((item) => (
                <div
                  key={`${item.product.id}-${item.size}-${item.color}`}
                  className="flex gap-4 p-5 group/item hover:bg-[#f0f0f0] transition-colors duration-200"
                >
                  {/* Product image */}
                  <div className="w-20 h-24 flex-shrink-0 overflow-hidden bg-[#e8e8e8]">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>

                  {/* Product details */}
                  <div className="flex-1 min-w-0">
                    <h4 className="font-condensed font-bold text-[#212529] text-sm leading-tight truncate tracking-wide uppercase">
                      {item.product.name}
                    </h4>
                    <p className="font-condensed text-[#212529]/45 text-xs mt-1 tracking-wide">
                      {item.size} / {item.color}
                    </p>
                    <p className="font-condensed text-[#212529] font-bold text-sm mt-1">
                      ${item.product.price}
                    </p>

                    {/* Quantity controls */}
                    <div className="flex items-center gap-3 mt-2">
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, item.size, item.color, item.quantity - 1)}
                        className="w-6 h-6 border border-[#d0d0d0] text-[#212529]/50 hover:border-[#212529] hover:text-[#212529] transition-all duration-200 text-sm font-condensed flex items-center justify-center"
                      >
                        −
                      </button>
                      <span className="font-condensed text-[#212529] text-sm w-4 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, item.size, item.color, item.quantity + 1)}
                        className="w-6 h-6 border border-[#d0d0d0] text-[#212529]/50 hover:border-[#212529] hover:text-[#212529] transition-all duration-200 text-sm font-condensed flex items-center justify-center"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Remove button */}
                  <button
                    onClick={() => onRemoveItem(item.product.id, item.size, item.color)}
                    className="self-start text-[#212529]/20 hover:text-red-500 transition-colors duration-200 opacity-0 group-hover/item:opacity-100 p-1"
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
          <div className="border-t border-[#e0e0e0] p-6 space-y-4 bg-[#f5f5f5]">
            {/* Subtotal */}
            <div className="flex justify-between items-center">
              <span className="font-condensed text-[#212529]/45 text-sm tracking-widest uppercase">Subtotal</span>
              <span className="font-condensed font-bold text-[#212529] text-lg">${total.toFixed(2)}</span>
            </div>

            {/* Gold divider */}
            <div className="h-px bg-[#212529]/30" />

            {/* Checkout button */}
            <button
              className="w-full py-4 bg-[#212529] text-[#f5f5f5] font-condensed font-bold text-sm tracking-[0.25em] uppercase transition-all duration-300 hover:bg-[#212529] hover:text-[#212529] active:scale-[0.98]"
              onClick={() => {
                toast('Checkout coming soon', {
                  description: 'Full payment processing launching with the next drop.',
                  style: toastStyle,
                });
              }}
            >
              CHECKOUT — ${total.toFixed(2)}
            </button>

            <p className="text-center font-body text-[#212529]/25 text-[10px] tracking-wide">
              Free shipping on orders over $150
            </p>
          </div>
        )}
      </div>
    </>
  );
}
