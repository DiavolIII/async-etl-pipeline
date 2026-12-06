import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Activity, RefreshCw, Zap } from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

export default function App() {
  const [history, setHistory] = useState({});
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);
    try {
      // Запрашиваем данные за всё время (или за последний день, если так настроено)
      const [histRes, sumRes] = await Promise.all([
        fetch(`${API_URL}/history?period=day`), 
        fetch(`${API_URL}/summary`)
      ]);
      
      if (!histRes.ok || !sumRes.ok) throw new Error('Network response was not ok');
      
      const histData = await histRes.json();
      const sumData = await sumRes.json();

      if (typeof histData === 'object' && typeof sumData === 'object') {
        setHistory(histData);
        setSummary(sumData);
      }
    } catch (e) {
      console.error("Fetch error:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 60000); // Обновление раз в минуту
    return () => clearInterval(interval);
  }, []);

  const handleKeyDown = (e) => { if (e.key === 'Enter') fetchData(); };

  // Безопасное форматирование чисел
  const formatPrice = (val) => {
    const num = Number(val);
    return isNaN(num) ? '0.00' : num.toFixed(2);
  };

  // Берем данные для графиков
  const btcData = history['BITCOIN'] || [];
  const ethData = history['ETHEREUM'] || [];

  return (
    <div className="min-h-screen p-4 md:p-8" onKeyDown={handleKeyDown} tabIndex={0}>
      <header className="flex justify-between items-center mb-8 border-b border-brand-gray pb-4">
        <motion.h1 initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="text-3xl font-bold text-white tracking-tighter">
          <span className="text-brand-red">CRYPTO</span> ETL TERMINAL
        </motion.h1>
        <button onClick={fetchData} className="flex items-center gap-2 bg-brand-gray px-4 py-2 rounded border border-brand-red hover:bg-brand-red/10 transition-all hover:shadow-neon-red">
          <RefreshCw size={18} className={loading ? 'animate-spin' : ''} /> SYNC (Enter)
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* График Bitcoin */}
        <div className="bg-brand-gray/50 p-6 rounded-xl border border-gray-800 hover:border-brand-gold/50 transition-colors shadow-2xl">
          <h2 className="text-xl font-bold text-brand-gold mb-4 flex items-center gap-2">
            <Activity size={24} /> Bitcoin (BTC)
          </h2>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={btcData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                <XAxis dataKey="time" stroke="#666" tickFormatter={(t) => new Date(t).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})} />
                <YAxis stroke="#666" domain={['auto', 'auto']} tickFormatter={(v) => `$${v}`} />
                <Tooltip contentStyle={{ backgroundColor: '#0a0a0a', borderColor: '#ff003c', color: '#fff' }} itemStyle={{ color: '#ffd700' }} formatter={(value) => [`$${formatPrice(value)}`, 'Цена']} />
                <Line type="monotone" dataKey="price" stroke="#ff003c" strokeWidth={3} dot={false} activeDot={{ r: 8, fill: '#ffd700', stroke: '#ff003c' }} animationDuration={1500} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* График Ethereum */}
        <div className="bg-brand-gray/50 p-6 rounded-xl border border-gray-800 hover:border-brand-red/50 transition-colors shadow-2xl">
          <h2 className="text-xl font-bold text-brand-gold mb-4 flex items-center gap-2">
            <Activity size={24} /> Ethereum (ETH)
          </h2>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={ethData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                <XAxis dataKey="time" stroke="#666" tickFormatter={(t) => new Date(t).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})} />
                <YAxis stroke="#666" domain={['auto', 'auto']} tickFormatter={(v) => `$${v}`} />
                <Tooltip contentStyle={{ backgroundColor: '#0a0a0a', borderColor: '#ff003c', color: '#fff' }} itemStyle={{ color: '#ffd700' }} formatter={(value) => [`$${formatPrice(value)}`, 'Цена']} />
                <Line type="monotone" dataKey="price" stroke="#ffd700" strokeWidth={3} dot={false} activeDot={{ r: 8, fill: '#ff003c', stroke: '#ffd700' }} animationDuration={1500} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Блок сводки по обеим валютам */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {['BITCOIN', 'ETHEREUM'].map((currency) => {
          const stats = summary?.stats?.[currency] || {};
          const latest = summary?.latest?.[currency] || {};
          return (
            <motion.div 
              key={currency}
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              className="bg-brand-gray/50 p-6 rounded-xl border border-gray-800 hover:border-brand-gold/50 transition-colors shadow-2xl"
            >
              <h2 className="text-xl font-bold text-brand-gold mb-4 flex items-center gap-2">
                <Zap size={20} /> Сводка ({currency})
              </h2>
              <div className="flex justify-between items-end mb-6">
                <div>
                  <p className="text-gray-400 text-sm mb-1">Текущая цена</p>
                  <p className="text-4xl font-bold text-white">${formatPrice(latest.price)}</p>
                </div>
                <div className="text-right">
                  <p className="text-gray-400 text-sm mb-1">Средняя</p>
                  <p className="text-xl font-bold text-brand-gold">${formatPrice(stats.avg)}</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-brand-dark p-3 rounded border border-gray-800">
                  <span className="text-gray-400 text-xs block mb-1">Максимум</span>
                  <span className="text-brand-gold font-bold">${formatPrice(stats.max)}</span>
                </div>
                <div className="bg-brand-dark p-3 rounded border border-gray-800">
                  <span className="text-gray-400 text-xs block mb-1">Минимум</span>
                  <span className="text-brand-red font-bold">${formatPrice(stats.min)}</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-8 p-4 bg-brand-red/10 border border-brand-red rounded-lg text-center max-w-sm mx-auto">
        <p className="text-sm text-brand-red font-bold mb-1">СТАТУС СИСТЕМЫ</p>
        <div className="flex items-center justify-center gap-2 text-white">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
          </span> ONLINE
        </div>
      </div>
    </div>
  );
}