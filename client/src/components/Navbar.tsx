/* ============================================================
   BLISSFUL — Navbar Component
   Palette: #f5f5f5 bg, #212529 text, #212529 gold
   Design: Clean editorial nav — transparent on hero, solid on scroll
   ============================================================ */

import { useState, useEffect } from 'react';
import { ShoppingBag, User, Heart, Package, HelpCircle, X, Menu } from 'lucide-react';
import { toast } from 'sonner';

interface NavbarProps {
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onFilterChange: (filter: string) => void;
  activeFilter: string;
}

export default function Navbar({ cartCount, wishlistCount, onOpenCart, onFilterChange, activeFilter }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'SHOP ALL', value: 'all' },
    { label: 'TOPS', value: 'tops' },
    { label: 'BOTTOMS', value: 'bottoms' },
  ];

  const toastStyle = { background: '#fff', border: '1px solid #e0e0e0', color: '#212529' };

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled ? 'rgba(245,245,245,0.97)' : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          borderBottom: scrolled ? '1px solid #e0e0e0' : '1px solid transparent',
          padding: scrolled ? '12px 0' : '20px 0',
        }}
      >
        <div className="container flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            className="font-condensed font-black text-2xl tracking-[0.15em] text-[#212529] hover:text-[#212529] transition-colors duration-300 uppercase"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          >
            BLISSFUL
          </a>

          {/* Center Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.value}
                onClick={() => {
                  onFilterChange(link.value);
                  const el = document.getElementById('products');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`nav-link text-sm ${
                  activeFilter === link.value
                    ? 'text-[#212529]'
                    : 'text-[#212529]/70'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Right Icons */}
          <div className="flex items-center gap-4">
            {/* Account */}
            <button
              className="hidden md:flex text-[#212529]/55 hover:text-[#212529] transition-colors duration-300 p-1"
              title="Account"
              onClick={() => {
                toast('Account feature coming soon', { description: 'Sign in & order history launching with the next drop.', style: toastStyle });
              }}
            >
              <User size={18} strokeWidth={1.5} />
            </button>

            {/* Wishlist */}
            <button
              className="hidden md:flex text-[#212529]/55 hover:text-[#212529] transition-colors duration-300 p-1 relative"
              title="Wishlist"
              onClick={() => {
                const el = document.getElementById('products');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <Heart size={18} strokeWidth={1.5} />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#212529] text-[#212529] text-[9px] font-bold flex items-center justify-center font-condensed">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Orders */}
            <button
              className="hidden md:flex text-[#212529]/55 hover:text-[#212529] transition-colors duration-300 p-1"
              title="Orders"
              onClick={() => {
                toast('Orders coming soon', { description: 'Track your drops here.', style: toastStyle });
              }}
            >
              <Package size={18} strokeWidth={1.5} />
            </button>

            {/* Cart Bag */}
            <button
              onClick={onOpenCart}
              className="relative flex items-center gap-2 text-[#212529]/55 hover:text-[#212529] transition-colors duration-300 p-1"
              title="Bag"
            >
              <ShoppingBag size={18} strokeWidth={1.5} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#212529] text-[#f5f5f5] text-[9px] font-bold flex items-center justify-center font-condensed">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile menu toggle */}
            <button
              className="md:hidden text-[#212529]/70 hover:text-[#212529] transition-colors duration-300 p-1"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      <div
        className={`fixed inset-0 z-40 transition-all duration-500 md:hidden ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-[#212529]/30 backdrop-blur-sm"
          onClick={() => setMenuOpen(false)}
        />
        {/* Menu Panel */}
        <div
          className={`absolute right-0 top-0 h-full w-72 bg-[#f5f5f5] border-l border-[#e0e0e0] flex flex-col transition-transform duration-500 ${
            menuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between p-6 border-b border-[#e8e8e8]">
            <span className="font-condensed font-black text-xl tracking-widest text-[#212529]">MENU</span>
            <button onClick={() => setMenuOpen(false)} className="text-[#212529]/50 hover:text-[#212529]">
              <X size={20} strokeWidth={1.5} />
            </button>
          </div>

          <div className="flex flex-col p-6 gap-6">
            {navLinks.map((link) => (
              <button
                key={link.value}
                onClick={() => {
                  onFilterChange(link.value);
                  setMenuOpen(false);
                  setTimeout(() => {
                    const el = document.getElementById('products');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }, 300);
                }}
                className={`nav-link text-left text-lg ${
                  activeFilter === link.value ? 'text-[#212529]' : 'text-[#212529]'
                }`}
              >
                {link.label}
              </button>
            ))}

            <div className="h-px bg-[#e8e8e8] my-2" />

            <button className="nav-link text-left text-base text-[#212529]/60 flex items-center gap-3">
              <User size={16} strokeWidth={1.5} /> Account
            </button>
            <button
              onClick={() => { onOpenCart(); setMenuOpen(false); }}
              className="nav-link text-left text-base text-[#212529]/60 flex items-center gap-3"
            >
              <ShoppingBag size={16} strokeWidth={1.5} /> Bag {cartCount > 0 && `(${cartCount})`}
            </button>
            <button className="nav-link text-left text-base text-[#212529]/60 flex items-center gap-3">
              <Package size={16} strokeWidth={1.5} /> Orders
            </button>
            <button className="nav-link text-left text-base text-[#212529]/60 flex items-center gap-3">
              <Heart size={16} strokeWidth={1.5} /> Wishlist {wishlistCount > 0 && `(${wishlistCount})`}
            </button>
            <button className="nav-link text-left text-base text-[#212529]/60 flex items-center gap-3">
              <HelpCircle size={16} strokeWidth={1.5} /> Contact / Help
            </button>
          </div>

          <div className="mt-auto p-6 border-t border-[#e8e8e8]">
            <p className="font-condensed text-[#212529] text-sm tracking-widest">Matthew 19:26</p>
          </div>
        </div>
      </div>
    </>
  );
}
