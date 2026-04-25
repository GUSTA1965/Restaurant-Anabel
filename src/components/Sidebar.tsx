import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, LayoutDashboard, UtensilsCrossed, Settings, LogOut, ShieldCheck } from 'lucide-react';
import { cn } from '../lib/utils';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (view: 'menu' | 'admin') => void;
  currentView: 'menu' | 'admin' | 'pedido';
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, onNavigate, currentView }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 left-0 bottom-0 w-[280px] bg-white z-[70] shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="p-6 bg-red-600 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-md border border-white/10">
                  <UtensilsCrossed size={20} />
                </div>
                <div>
                  <h2 className="font-bold text-lg leading-tight">Delicia Gourmet</h2>
                  <p className="text-white/60 text-[10px] uppercase tracking-widest font-medium">Panel de Control</p>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Navigation */}
            <div className="flex-1 p-4 space-y-2 overflow-y-auto">
              <div className="px-3 mb-2">
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Navegación</span>
              </div>
              
              <button
                onClick={() => { onNavigate('menu'); onClose(); }}
                className={cn(
                  "w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all font-bold",
                  currentView === 'menu' 
                    ? "bg-red-50 text-red-600" 
                    : "text-gray-500 hover:bg-gray-100"
                )}
              >
                <LayoutDashboard size={22} />
                <span>Menú Principal</span>
              </button>

              <button
                onClick={() => { onNavigate('admin'); onClose(); }}
                className={cn(
                  "w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all font-bold",
                  currentView === 'admin' 
                    ? "bg-red-50 text-red-600" 
                    : "text-gray-500 hover:bg-gray-100"
                )}
              >
                <ShieldCheck size={22} className="text-red-500" />
                <span>Administrador</span>
              </button>
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-gray-100 italic text-[10px] text-gray-400 text-center">
              V 1.0.4 - 2026
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
