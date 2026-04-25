import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import * as XLSX from 'xlsx';
import { 
  ArrowLeft, 
  Download, 
  Search, 
  Calendar, 
  User, 
  ShoppingBag, 
  CheckCircle2, 
  Clock, 
  MoreVertical,
  Filter,
  TrendingUp,
  CreditCard,
  Phone,
  FileSpreadsheet,
  X
} from 'lucide-react';
import { cn } from '../lib/utils';

// Mock data until Firebase is fully connected
const MOCK_ORDERS = [
  {
    id: 'ORD-001',
    customer: 'Juan Pérez',
    phone: '943 800 581',
    total: 125.50,
    status: 'completado',
    date: '2026-04-25',
    time: '10:15',
    items: 3,
    type: 'delivery',
    payment: 'yape'
  },
  {
    id: 'ORD-002',
    customer: 'Maria Garcia',
    phone: '998 123 456',
    total: 48.00,
    status: 'pendiente',
    date: '2026-04-25',
    time: '10:30',
    items: 1,
    type: 'takeaway',
    payment: 'tarjeta'
  },
  {
    id: 'ORD-003',
    customer: 'Carlos Lopez',
    phone: '955 667 788',
    total: 82.20,
    status: 'procesando',
    date: '2026-04-24',
    time: '10:45',
    items: 2,
    type: 'delivery',
    payment: 'yape'
  }
];

interface AdminViewProps {
  onBack: () => void;
}

export const AdminView: React.FC<AdminViewProps> = ({ onBack }) => {
  const [filter, setFilter] = React.useState('todos');
  const [selectedDate, setSelectedDate] = React.useState(new Date().toISOString().split('T')[0]);
  const [showLiquidation, setShowLiquidation] = React.useState(false);

  const filteredOrders = React.useMemo(() => {
    return MOCK_ORDERS.filter(order => {
      const matchesStatus = filter === 'todos' || order.status === filter;
      const matchesDate = order.date === selectedDate;
      return matchesStatus && matchesDate;
    });
  }, [filter, selectedDate]);

  const stats = {
    totalSales: filteredOrders.reduce((acc, curr) => acc + curr.total, 0),
    activeOrders: filteredOrders.filter(o => o.status !== 'completado').length,
    completedToday: filteredOrders.filter(o => o.status === 'completado').length
  };

  const handleLiquidation = () => {
    // 1. Prepare data for Excel
    const liquidationData = filteredOrders.map(order => ({
      'ID Pedido': order.id,
      'Cliente': order.customer,
      'Teléfono': order.phone,
      'Fecha': order.date,
      'Hora': order.time,
      'Productos (Cant)': order.items,
      'Tipo': order.type.toUpperCase(),
      'Pago': order.payment.toUpperCase(),
      'Monto (S/)': order.total.toFixed(2),
      'Estado': order.status.toUpperCase()
    }));

    // 2. Add a total row
    liquidationData.push({
      'ID Pedido': '',
      'Cliente': 'TOTAL DEL DÍA',
      'Teléfono': '',
      'Fecha/Hora': '',
      'Productos (Cant)': '',
      'Tipo': '',
      'Pago': '',
      'Monto (S/)': stats.totalSales.toFixed(2),
      'Estado': ''
    });

    // 3. Create Workbook and Worksheet
    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.json_to_sheet(liquidationData);

    // 4. Style (Simple column width setup)
    const wscols = [
      { wch: 15 }, // ID
      { wch: 25 }, // Cliente
      { wch: 15 }, // Tel
      { wch: 20 }, // Date
      { wch: 15 }, // items
      { wch: 12 }, // type
      { wch: 12 }, // payment
      { wch: 15 }, // amount
      { wch: 15 }  // status
    ];
    ws['!cols'] = wscols;

    // 5. Append and Save
    XLSX.utils.book_append_sheet(wb, ws, "Liquidación Diaria");
    const today = new Date().toISOString().split('T')[0];
    XLSX.writeFile(wb, `Liquidacion_Diaria_${today}.xlsx`);
    
    setShowLiquidation(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-gray-50 flex flex-col"
    >
      {/* Admin Header */}
      <div className="bg-red-600 px-6 py-4 text-white sticky top-0 z-50 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <ArrowLeft size={24} />
          </button>
          <div>
            <h2 className="text-xl font-bold tracking-tight">Panel de Administración</h2>
            <p className="text-red-100 text-xs font-medium uppercase tracking-widest">Gestión de Pedidos</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setShowLiquidation(true)}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 rounded-xl transition-all shadow-md font-bold text-sm"
          >
            <FileSpreadsheet size={18} />
            <span className="hidden md:inline">Liquidar Diario</span>
          </button>
          <button className="p-2.5 bg-red-500 hover:bg-red-400 rounded-xl transition-all border border-red-400/50">
            <Download size={20} />
          </button>
        </div>
      </div>

      <div className="flex-1 max-w-7xl mx-auto w-full p-4 md:p-8 space-y-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { label: 'Ventas del Día', value: `S/ ${stats.totalSales.toFixed(2)}`, icon: TrendingUp, color: 'bg-green-500' },
            { label: 'Pedidos Activos', value: stats.activeOrders, icon: Clock, color: 'bg-orange-500' },
            { label: 'Entregados', value: stats.completedToday, icon: CheckCircle2, color: 'bg-blue-500' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-5"
            >
              <div className={cn("p-4 rounded-2xl text-white shadow-lg", stat.color)}>
                <stat.icon size={28} />
              </div>
              <div>
                <p className="text-sm font-bold text-gray-400 uppercase tracking-wide">{stat.label}</p>
                <p className="text-3xl font-black text-gray-900 mt-1">{stat.value}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Filters and Search */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex flex-wrap items-center gap-3">
            {/* Calendar Filter */}
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-red-600" size={18} />
              <input 
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-600/10 focus:border-red-600 transition-all font-bold text-sm text-gray-700"
              />
            </div>
            
            <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-hide">
              {['todos', 'pendiente', 'procesando', 'completado'].map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={cn(
                    "px-4 py-2 rounded-xl text-sm font-bold capitalize whitespace-nowrap transition-all",
                    filter === f 
                      ? "bg-red-600 text-white shadow-md" 
                      : "bg-gray-50 text-gray-400 hover:bg-gray-100"
                  )}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Buscar cliente o pedido..."
              className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-600/10 focus:border-red-600 transition-all w-full md:w-64"
            />
          </div>
        </div>

        {/* Excel-like Table View */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="px-6 py-5 text-xs font-black text-gray-400 uppercase tracking-widest">ID Pedido</th>
                  <th className="px-6 py-5 text-xs font-black text-gray-400 uppercase tracking-widest">Cliente</th>
                  <th className="px-6 py-5 text-xs font-black text-gray-400 uppercase tracking-widest">Fecha / Hora</th>
                  <th className="px-6 py-5 text-xs font-black text-gray-400 uppercase tracking-widest">Total</th>
                  <th className="px-6 py-5 text-xs font-black text-gray-400 uppercase tracking-widest text-center">Estado</th>
                  <th className="px-6 py-5 text-xs font-black text-gray-400 uppercase tracking-widest text-center">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50/50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-red-50 text-red-600 flex items-center justify-center">
                          <ShoppingBag size={14} />
                        </div>
                        <span className="font-mono font-bold text-gray-900">{order.id}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="space-y-0.5">
                        <p className="font-bold text-gray-900">{order.customer}</p>
                        <div className="flex items-center gap-1.5 text-xs text-gray-400">
                          <Phone size={10} />
                          <span>{order.phone}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-0.5 text-gray-500 font-medium">
                        <div className="flex items-center gap-2">
                          <Calendar size={14} />
                          <span className="text-sm">{order.date}</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs opacity-60">
                          <Clock size={12} />
                          <span>{order.time}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-lg font-black text-red-600">S/ {order.total.toFixed(2)}</span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={cn(
                        "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border",
                        order.status === 'completado' ? "bg-green-50 text-green-600 border-green-100" :
                        order.status === 'pendiente' ? "bg-orange-50 text-orange-600 border-orange-100" :
                        "bg-red-50 text-red-600 border-red-100"
                      )}>
                        {order.status === 'completado' && <CheckCircle2 size={10} />}
                        {order.status === 'pendiente' && <Clock size={10} />}
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button className="p-2 text-gray-300 hover:text-red-600 hover:bg-white rounded-lg transition-all">
                        <MoreVertical size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filteredOrders.length === 0 && (
            <div className="py-20 text-center text-gray-400">
              <ShoppingBag size={48} className="mx-auto mb-4 opacity-20" />
              <p className="font-bold">No hay pedidos para la fecha seleccionada</p>
            </div>
          )}
        </div>
      </div>

      {/* Liquidation Modal */}
      <AnimatePresence>
        {showLiquidation && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowLiquidation(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative bg-white w-full max-w-md rounded-3xl shadow-2xl p-8 overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4">
                <button 
                  onClick={() => setShowLiquidation(false)}
                  className="p-2 hover:bg-gray-100 rounded-full text-gray-400 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-6">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center">
                  <FileSpreadsheet size={32} />
                </div>
                
                <div>
                  <h3 className="text-2xl font-black text-gray-900 leading-tight">Liquidar Jornada</h3>
                  <p className="text-gray-500 mt-2 font-medium">
                    Reporte para el día: <span className="text-red-600 font-bold">{selectedDate}</span>
                  </p>
                  <p className="text-gray-400 text-xs mt-2">
                    Se generará un archivo Excel con los {filteredOrders.length} pedidos de esta fecha.
                  </p>
                </div>

                <div className="bg-gray-50 p-4 rounded-2xl space-y-3 border border-gray-100">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-400 font-bold uppercase tracking-wider">Total Ventas:</span>
                    <span className="text-xl font-black text-green-600">S/ {stats.totalSales.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-400 font-bold uppercase tracking-wider">Cant. Pedidos:</span>
                    <span className="text-xl font-black text-gray-900">{filteredOrders.length}</span>
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    onClick={() => setShowLiquidation(false)}
                    className="flex-1 px-6 py-4 rounded-2xl font-bold bg-gray-100 text-gray-400 hover:bg-gray-200 transition-all"
                  >
                    Cancelar
                  </button>
                  <button
                    onClick={handleLiquidation}
                    disabled={filteredOrders.length === 0}
                    className={cn(
                      "flex-1 px-6 py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-2",
                      filteredOrders.length > 0 
                        ? "bg-green-600 text-white hover:bg-green-700 shadow-lg shadow-green-100" 
                        : "bg-gray-200 text-gray-400 cursor-not-allowed"
                    )}
                  >
                    <Download size={20} />
                    Excel
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
