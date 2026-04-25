import React from 'react';
import { ShoppingCart, Menu } from 'lucide-react';
import { motion } from 'motion/react';

interface HeaderProps {
  cartCount: number;
  onCartClick: () => void;
  onMenuClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ cartCount, onCartClick, onMenuClick }) => {
  return (
    <header className="sticky top-0 z-40 w-full bg-red-600 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 h-16 relative flex items-center justify-between">
        <div className="flex items-center">
          <button 
            onClick={onMenuClick}
            className="p-2 text-white hover:bg-white/10 rounded-lg transition-colors"
          >
            <Menu size={24} />
          </button>
        </div>

        <button
          onClick={onCartClick}
          className="relative p-2.5 bg-white text-red-600 hover:bg-gray-100 rounded-full transition-all flex items-center justify-center shadow-sm"
        >
          <ShoppingCart size={22} />
          {cartCount > 0 && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-1 -right-1 bg-gray-900 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full shadow-sm"
            >
              {cartCount}
            </motion.span>
          )}
        </button>
      </div>
    </header>
  );
};
