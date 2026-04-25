import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trash2, Plus, Minus, Send, MapPin, ShoppingBag, CreditCard, Banknote, ArrowLeft } from 'lucide-react';
import { CartItem, PaymentMethod } from '../types';
import { cn } from '../lib/utils';
import { RESTAURANT_CONFIG } from '../constants';

interface PedidoViewProps {
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onBack: () => void;
}

export const PedidoView: React.FC<PedidoViewProps> = ({
  items,
  onUpdateQuantity,
  onRemove,
  onBack,
}) => {
  const [deliveryType, setDeliveryType] = React.useState<'delivery' | 'takeaway'>('delivery');
  const [paymentMethod, setPaymentMethod] = React.useState<PaymentMethod>('yape');
  const [formData, setFormData] = React.useState({
    name: '',
    address: '',
    phone: '',
  });

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleSendOrder = () => {
    if (!formData.name || !formData.phone || (deliveryType === 'delivery' && !formData.address)) {
      alert('Por favor completa los campos obligatorios.');
      return;
    }

    const orderText = `
*NUEVO PEDIDO - DELICIA GOURMET*
--------------------------------
*Cliente:* ${formData.name}
*Teléfono:* ${formData.phone}
*Tipo:* ${deliveryType === 'delivery' ? '🛵 Delivery' : '🥡 Para recoger'}
${deliveryType === 'delivery' ? `*Dirección:* ${formData.address}` : ''}
*Pago:* ${paymentMethod.toUpperCase()}
--------------------------------
*PEDIDO:*
${items.map(item => `- ${item.quantity}x ${item.name} (S/ ${(item.price * item.quantity).toFixed(2)})`).join('\n')}
--------------------------------
*TOTAL:* S/ ${total.toFixed(2)}
    `.trim();

    const whatsappUrl = `https://wa.me/${RESTAURANT_CONFIG.whatsapp}?text=${encodeURIComponent(orderText)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="min-h-screen bg-gray-50 flex flex-col"
    >
      <div className="bg-red-600 p-4 text-white flex items-center gap-4 sticky top-0 z-50">
        <button onClick={onBack} className="p-2 hover:bg-white/10 rounded-full transition-colors">
          <ArrowLeft size={24} />
        </button>
        <h2 className="text-xl font-bold">Carrito de Compras</h2>
      </div>

      <div className="flex-1 w-full overflow-y-auto">
        <div className="max-w-2xl mx-auto p-4 space-y-6 pb-40">
          <AnimatePresence mode="wait">
            {items.length === 0 ? (
              <motion.div 
                key="empty"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="flex flex-col items-center justify-center py-20 text-center text-gray-400"
              >
                <div className="bg-gray-100 p-8 rounded-full mb-4">
                  <ShoppingBag size={64} />
                </div>
                <p className="text-xl">Tu carrito está vacío</p>
                <button 
                  onClick={onBack}
                  className="mt-6 bg-red-600 text-white px-8 py-3 rounded-xl font-bold"
                >
                  Ver el menú
                </button>
              </motion.div>
            ) : (
              <motion.div 
                key="cart"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-6"
              >
                {/* Order Items */}
                <div className="space-y-3">
                  <h3 className="font-bold text-gray-900 text-lg">Productos Seleccionados</h3>
                  <div className="space-y-3">
                    {items.map((item) => (
                      <div key={item.id} className="bg-white p-4 rounded-2xl border border-gray-100 flex gap-4 shadow-sm">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-24 h-24 object-cover rounded-xl"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between items-start">
                            <h4 className="font-bold text-gray-900 truncate">{item.name}</h4>
                            <button onClick={() => onRemove(item.id)} className="text-gray-300 hover:text-red-500 transition-colors">
                              <Trash2 size={18} />
                            </button>
                          </div>
                          <p className="text-red-600 font-bold">S/ {item.price.toFixed(2)}</p>
                          <div className="flex items-center justify-between mt-3">
                            <div className="flex items-center gap-3 bg-gray-50 rounded-xl p-1.5 border border-gray-100">
                              <button
                                onClick={() => onUpdateQuantity(item.id, -1)}
                                className="w-8 h-8 flex items-center justify-center bg-white hover:bg-gray-100 rounded-lg shadow-sm transition-all"
                              >
                                <Minus size={16} />
                              </button>
                              <span className="font-bold text-base w-6 text-center">{item.quantity}</span>
                              <button
                                onClick={() => onUpdateQuantity(item.id, 1)}
                                className="w-8 h-8 flex items-center justify-center bg-white hover:bg-gray-100 rounded-lg shadow-sm transition-all"
                              >
                                <Plus size={16} />
                              </button>
                            </div>
                            <span className="text-gray-900 font-black">
                              S/ {(item.price * item.quantity).toFixed(2)}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Delivery Type */}
                <div className="space-y-3">
                  <h3 className="font-bold text-gray-900 text-lg">¿Cómo recibes tu pedido?</h3>
                  <div className="relative flex p-1 bg-red-600 rounded-2xl w-full overflow-hidden">
                    <motion.div
                      className="absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] bg-white rounded-xl shadow-sm border border-gray-100"
                      animate={{ 
                        x: deliveryType === 'delivery' ? '0%' : '100%' 
                      }}
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                    <button
                      onClick={() => setDeliveryType('delivery')}
                      className={cn(
                        "relative flex-1 py-3 text-sm font-black uppercase tracking-wider transition-colors z-10",
                        deliveryType === 'delivery' ? "text-black" : "text-black/70"
                      )}
                    >
                      Delivery
                    </button>
                    <button
                      onClick={() => setDeliveryType('takeaway')}
                      className={cn(
                        "relative flex-1 py-3 text-sm font-black uppercase tracking-wider transition-colors z-10",
                        deliveryType === 'takeaway' ? "text-black" : "text-black/70"
                      )}
                    >
                      Para Llevar
                    </button>
                  </div>
                </div>

                {/* Payment Method */}
                <div className="space-y-3">
                  <h3 className="font-bold text-gray-900 text-lg">Método de Pago</h3>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { 
                        id: 'yape', 
                        icon: (
                          <img 
                            src="https://yt3.googleusercontent.com/ytc/AIdro_nN_Y_vG8fQpW_S-_XF3W9X4X_Y_S_T=s176-c-k-c0x00ffffff-no-rj" 
                            alt="Yape" 
                            className="w-6 h-6 rounded-md"
                            referrerPolicy="no-referrer"
                          />
                        ), 
                        label: 'Yape / Plin', 
                        color: 'bg-white' 
                      },
                      { id: 'tarjeta', icon: <CreditCard size={24} />, label: 'Tarjeta', color: 'bg-blue-500' },
                      { id: 'interbank', icon: <Banknote size={24} />, label: 'Interbank', color: 'bg-green-500' },
                    ].map((method) => (
                      <button
                        key={method.id}
                        onClick={() => setPaymentMethod(method.id as PaymentMethod)}
                        className={cn(
                          "flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all",
                          paymentMethod === method.id 
                            ? "border-red-600 bg-red-50 text-red-600 shadow-md" 
                            : "border-gray-100 bg-white text-gray-500 hover:border-gray-200"
                        )}
                      >
                        <div className={cn("p-2 rounded-xl text-white", method.color)}>
                          {method.icon}
                        </div>
                        <span className="text-[11px] font-bold uppercase text-center leading-tight">{method.label}</span>
                      </button>
                    ))}
                  </div>

                  {/* Payment Method Details */}
                  {paymentMethod === 'yape' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="mt-4 p-5 bg-white rounded-3xl border-2 border-purple-500 shadow-xl relative overflow-hidden"
                    >
                      <div className="flex flex-col items-center gap-4">
                        <div className="flex items-center gap-2 self-start">
                          <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-white">
                            <ShoppingBag size={18} />
                          </div>
                          <h4 className="text-xs font-black text-purple-700 uppercase tracking-widest">Pago con Yape o Plin</h4>
                        </div>

                        <div className="w-full bg-gray-50 rounded-2xl p-6 flex flex-col items-center gap-6 border border-gray-100">
                          <div className="w-full max-w-[280px] aspect-[3/4] bg-white p-4 rounded-xl shadow-inner border border-gray-100 flex items-center justify-center overflow-hidden">
                            <img 
                              src={`https://drive.google.com/thumbnail?id=1i5t1s34Bx3pgTzFLVFSFrn8kR45DDwLY&sz=w1000`}
                              alt="QR de Pago Yape"
                              className="w-full h-full object-contain hover:scale-105 transition-transform duration-500"
                              referrerPolicy="no-referrer"
                              crossOrigin="anonymous"
                            />
                          </div>
                          
                          <div className="text-center bg-white px-6 py-3 rounded-2xl shadow-sm border border-gray-50 w-full max-w-[280px]">
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Número de celular</p>
                            <p className="text-2xl font-black text-black leading-none tracking-tighter">+51 943 800 581</p>
                          </div>
                        </div>

                        <div className="w-full space-y-2">
                          <p className="text-[10px] font-bold text-black uppercase ml-1">Sube el comprobante de pago</p>
                          <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-200 hover:border-purple-300 hover:bg-purple-50 rounded-2xl cursor-pointer transition-all group">
                            <div className="flex flex-col items-center justify-center pt-5 pb-6">
                              <div className="p-3 bg-white rounded-full shadow-sm mb-2 group-hover:scale-110 transition-transform">
                                <CreditCard className="w-6 h-6 text-purple-600" />
                              </div>
                              <p className="text-xs text-gray-500 font-bold uppercase tracking-tight">Seleccionar de la galería</p>
                              <p className="text-[9px] text-gray-400 mt-1 uppercase font-medium italic">o tomar una foto</p>
                            </div>
                            <input type="file" className="hidden" accept="image/*" />
                          </label>
                        </div>

                        <div className="flex items-start gap-2 text-[10px] text-purple-900/70 font-medium italic">
                          <div className="mt-0.5">•</div>
                          <p>Luego de pagar y subir tu voucher, dale clic al botón verde de abajo para confirmar el envío por WhatsApp.</p>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* Payment Method Details */}
                  {paymentMethod === 'interbank' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="mt-4 p-5 bg-white rounded-3xl border-2 border-green-500 shadow-xl relative overflow-hidden"
                    >
                      <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                        <Banknote size={80} className="text-green-600" />
                      </div>
                      <div className="flex items-center gap-2 mb-4">
                        <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center text-white">
                          <Banknote size={18} />
                        </div>
                        <h4 className="text-xs font-black text-black uppercase tracking-widest">Datos de Cuenta Interbank</h4>
                      </div>
                        
                        <div className="space-y-3">
                          <div className="p-3 bg-gray-50 rounded-2xl border border-gray-200 group transition-all">
                            <p className="text-[10px] font-bold text-black uppercase mb-1 ml-1">Cuenta Simple Soles</p>
                            <p className="text-2xl font-black text-black tracking-wider">8983448315420</p>
                          </div>
                          
                          <div className="p-3 bg-gray-50 rounded-2xl border border-gray-200">
                            <p className="text-[10px] font-bold text-black uppercase mb-1 ml-1">CCI (Interbancaria)</p>
                            <p className="text-2xl font-black text-black tracking-wider break-all leading-tight">00389801344831542046</p>
                          </div>

                          <div className="flex items-start gap-2 pt-2 text-[10px] text-black font-medium italic">
                            <div className="mt-0.5">•</div>
                            <p>Por favor, envía una captura de pantalla del voucher por WhatsApp después de confirmar tu pedido.</p>
                          </div>
                        </div>
                      </motion.div>
                  )}
                </div>

                {/* Customer Info */}
                <div className="space-y-4 bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                  <h3 className="font-bold text-gray-900 text-lg">Tus Datos</h3>
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-gray-400 uppercase ml-1">Nombre Completo</label>
                      <input
                        type="text"
                        placeholder="Ej. Juan Pérez"
                        value={formData.name}
                        onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-4 focus:ring-red-600/10 focus:border-red-600 transition-all"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-gray-400 uppercase ml-1">WhatsApp</label>
                      <input
                        type="tel"
                        placeholder="Ej. 999 999 999"
                        value={formData.phone}
                        onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-4 focus:ring-red-600/10 focus:border-red-600 transition-all"
                      />
                    </div>
                    {deliveryType === 'delivery' && (
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-gray-400 uppercase ml-1">Dirección de Entrega</label>
                        <textarea
                          placeholder="Calle, Número, Urbanización, Referencia..."
                          value={formData.address}
                          onChange={(e) => setFormData(prev => ({ ...prev, address: e.target.value }))}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-4 focus:ring-red-600/10 focus:border-red-600 transition-all min-h-[100px]"
                        />
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Floating Order Button */}
      {items.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 shadow-[0_-10px_30px_rgba(0,0,0,0.05)] z-50">
          <div className="max-w-2xl mx-auto">
            <div className="flex justify-between items-center mb-4 px-2">
              <span className="text-gray-500 font-medium">Subtotal a pagar:</span>
              <span className="text-3xl font-black text-red-600 leading-none">S/ {total.toFixed(2)}</span>
            </div>
            <div className="flex justify-center">
              <motion.button
                onClick={handleSendOrder}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                animate={{ 
                  boxShadow: ["0px 0px 0px rgba(34, 197, 94, 0)", "0px 0px 20px rgba(34, 197, 94, 0.4)", "0px 0px 0px rgba(34, 197, 94, 0)"]
                }}
                transition={{ 
                  boxShadow: { duration: 2, repeat: Infinity }
                }}
                className="w-auto px-10 bg-green-600 hover:bg-green-700 text-white py-3 rounded-2xl font-black text-sm flex items-center justify-center gap-2 transition-all shadow-lg shadow-green-100 uppercase tracking-widest"
              >
                <Send size={16} />
                Confirmar por WhatsApp
              </motion.button>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
};
