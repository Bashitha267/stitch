import { Menu, ShoppingCart } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import Cart from './Cart';

export default function Header() {
  const { cartCount } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'Bags', path: '/bags' },
    { label: 'Hats', path: '/hats' },
    { label: 'Crop Tops', path: '/croptops' },
    { label: 'About Us', path: '/about' },
  ];

  const isActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <header className="bg-[#E7E5D9] dark:bg-[#5E5946] sticky top-0 z-50 shadow-sm rounded-b-lg">
      {/* Top blue line */}
      <div className="h-1 bg-[#AE887B] w-full"></div>
      
      <div className="flex h-16 items-center justify-between px-4 md:px-8 lg:px-12">
        {/* Hamburger Menu - Mobile Only */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden flex h-12 w-12 items-center justify-center rounded-lg text-[#5E5946] dark:text-[#F0DED0] hover:bg-[#F0DED0] dark:hover:bg-[#5E5946]/80 transition-colors"
        >
          <Menu size={24} />
        </button>

        {/* Title */}
        <Link
          to="/"
          className="text-lg md:text-xl lg:text-2xl font-bold text-[#5E5946] dark:text-[#F0DED0] hover:text-[#AE887B] dark:hover:text-[#D9BFB1] transition-colors"
        >
         Loop & Stitch
        </Link>

        {/* Desktop Navigation - Hidden on Mobile */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`text-sm lg:text-base font-medium hover:text-[#AE887B] dark:hover:text-[#D9BFB1] transition-colors ${
                isActive(item.path)
                  ? 'text-[#AE887B] dark:text-[#D9BFB1] border-b-2 border-[#AE887B] dark:border-[#D9BFB1]'
                  : 'text-[#5E5946] dark:text-[#F0DED0]'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Shopping Cart */}
        <div className="relative">
          <button
            onClick={() => setCartOpen(true)}
            className="flex h-12 w-12 items-center justify-center rounded-lg text-[#5E5946] dark:text-[#F0DED0] hover:bg-[#F0DED0] dark:hover:bg-[#5E5946]/80 transition-colors"
          >
            <ShoppingCart size={24} />
          </button>
          {cartCount > 0 && (
            <div className="absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#AE887B] text-xs font-bold text-white">
              {cartCount}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <nav className="md:hidden border-t border-[#C3C1AB] dark:border-[#AE887B] bg-[#E7E5D9] dark:bg-[#5E5946]">
          <div className="px-4 py-2">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`block w-full text-left py-3 px-2 rounded-lg hover:bg-[#F0DED0] dark:hover:bg-[#5E5946]/80 transition-colors ${
                  isActive(item.path)
                    ? 'font-bold bg-[#F0DED0] dark:bg-[#5E5946]/80 text-[#AE887B] dark:text-[#D9BFB1]'
                    : 'text-[#5E5946] dark:text-[#F0DED0]'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}

      {/* Cart Component */}
      <Cart isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </header>
  );
}
