import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Trash2, TrendingDown, Bell, Loader2, ShoppingCart, ArrowUpRight, Sparkles } from 'lucide-react';
import { wishlistService } from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function Wishlist() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchWishlist();
  }, []);

  const fetchWishlist = async () => {
    try {
      const response = await wishlistService.get();
      setItems(response.data);
    } catch (err) {
      setError('System encryption failure while accessing wishlist.');
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (productId) => {
    try {
      await wishlistService.remove(productId);
      setItems(items.filter(item => item.productId !== productId));
    } catch (err) {
      alert('Unable to de-register product from tracking.');
    }
  };

  if (loading) {
    return (
      <div className="container flex flex-col items-center justify-center min-h-[70vh]">
        <Loader2 className="w-16 h-16 animate-spin text-primary mb-6" />
        <p className="text-[10px] uppercase font-black tracking-[0.2em] text-primary animate-pulse">Accessing Vaulted Records...</p>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden min-h-screen">
      {/* Background Shapes */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-30">
        <div className="absolute top-[10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/10 blur-[150px] animate-[pulse-glow_8s_infinite]" style={{ animationDelay: '-1s' }}></div>
        <div className="absolute bottom-[20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-secondary/10 blur-[150px] animate-[pulse-glow_12s_infinite]" style={{ animationDelay: '-4s' }}></div>
      </div>
      
      {/* Grid Overlay */}
      <div className="absolute inset-0 -z-10 opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(var(--primary) 0.5px, transparent 0.5px)', backgroundSize: '30px 30px' }}></div>

      <div className="container py-16 max-w-6xl">
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           animate={{ opacity: 1, scale: 1 }}
           className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border-primary-glow/30 mb-6 group cursor-pointer relative overflow-hidden">
               <div className="absolute top-0 left-0 w-full h-[500%] bg-gradient-to-b from-primary/10 to-transparent animate-[scanning_4s_infinite] pointer-events-none"></div>
               <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Acquisition Vault</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black mb-3 tracking-tighter"><span className="text-gradient-primary">Monitored Assets</span></h1>
            <p className="text-text-muted text-lg max-w-xl italic">Centralized repository for tracked inventory and high-value price signals.</p>
          </div>
          <div className="flex items-center gap-4 card-pro !p-6 !border-white/5">
             <div className="w-12 h-12 rounded-xl glass border-primary-glow/30 flex items-center justify-center">
                <Bell className="text-primary w-6 h-6 animate-pulse" />
             </div>
             <div>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-text-muted">Signal Status</p>
                <p className="text-sm font-black text-primary uppercase tracking-widest mt-1">Monitoring Active</p>
             </div>
          </div>
        </motion.div>

        {error && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card-pro !border-red-500/30 !bg-red-500/5 text-red-400 p-6 text-center font-bold mb-10">
            {error}
          </motion.div>
        )}

        <div className="grid lg:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {items.length === 0 ? (
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="lg:col-span-2 card-pro !bg-surface-elevated/20 !border-dashed border-white/10 py-32 flex flex-col items-center justify-center text-center"
              >
                <div className="w-24 h-24 rounded-full glass flex items-center justify-center mb-8 shadow-[0_0_30px_rgba(0,0,0,0.5)]">
                  <Heart className="w-10 h-10 text-white/30" />
                </div>
                <h3 className="text-3xl font-black mb-4">Vault Empty</h3>
                <p className="text-text-muted max-w-sm italic mb-10 text-lg leading-relaxed">Your monitoring vault is currently dormant. Initialize tracking to begin signal detection.</p>
                <button onClick={() => navigate('/')} className="btn-pro btn-pro-primary px-12 h-[60px]">Initialize Exploration</button>
              </motion.div>
            ) : (
              items.map((item, i) => (
                <motion.div 
                  key={item.id}
                  layout
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: i * 0.05 }}
                  className="card-pro group flex flex-col md:flex-row items-center gap-8 py-8 px-8"
                >
                  <div className="w-20 h-20 rounded-2xl glass border-primary-glow/30 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform duration-500 text-primary">
                    <ShoppingCart className="w-8 h-8" />
                  </div>
                  
                  <div className="flex-1 text-center md:text-left relative z-10 w-full">
                    <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
                       <Sparkles className="w-4 h-4 text-primary opacity-50" />
                       <h3 className="text-2xl font-black tracking-tighter group-hover:text-primary transition-colors">{item.productName}</h3>
                    </div>
                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-8">
                      <div className="flex flex-col">
                        <span className="text-[9px] font-black uppercase tracking-[0.2em] text-text-muted mb-1">Target Index</span>
                        <span className="text-xl font-black text-white group-hover:text-primary transition-colors">
                          ₹{item.targetPrice?.toLocaleString() || 'MARKET MIN'}
                        </span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[9px] font-black uppercase tracking-[0.2em] text-text-muted mb-1">Surveillance</span>
                        <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg glass text-[9px] font-black uppercase tracking-widest group-hover:border-primary/30 text-white">
                          <Loader2 className="w-3 h-3 animate-spin text-primary" /> Active
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex md:flex-col gap-4 w-full md:w-auto relative z-10">
                    <button 
                      onClick={() => navigate('/', { state: { autoSearch: item.productName } })}
                      className="flex-1 md:flex-none btn-pro btn-pro-primary !py-0 !px-6 h-[50px] flex items-center justify-center"
                    >
                      <ArrowUpRight className="w-5 h-5" />
                    </button>
                    <button 
                      onClick={() => handleRemove(item.productId)}
                      className="h-[50px] w-full md:w-[72px] flex items-center justify-center rounded-xl glass border-white/5 text-text-muted hover:text-red-400 hover:border-red-400/30 transition-all duration-300"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
