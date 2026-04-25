import React from 'react';
import { Product } from '../types';
import { Plus } from 'lucide-react';
import { motion } from 'motion/react';

interface MenuCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export const MenuCard: React.FC<MenuCardProps> = ({ product, onAddToCart }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 group hover:shadow-md transition-shadow"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-50">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="p-3 md:p-4">
        <h3 className="font-bold text-gray-900 text-sm md:text-lg mb-1 leading-tight line-clamp-1">{product.name}</h3>
        <p className="text-gray-500 text-[10px] md:text-sm line-clamp-2 mb-3 md:mb-4 leading-relaxed">
          {product.description}
        </p>
        <div className="flex items-center gap-2">
          <div className="flex-1">
            <button
              onClick={() => onAddToCart(product)}
              className="w-full bg-red-600 hover:bg-red-700 text-white py-2 md:py-2.5 rounded-lg md:rounded-xl text-xs md:text-base font-bold flex items-center justify-center transition-colors active:scale-95"
            >
              Pedido
            </button>
          </div>
          <div className="bg-gray-100 px-2 md:px-3 py-2 md:py-2.5 rounded-lg md:rounded-xl">
            <span className="font-bold text-red-600 text-[10px] md:text-sm whitespace-nowrap">
              S/ {product.price.toFixed(2)}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
