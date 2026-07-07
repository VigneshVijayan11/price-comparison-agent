import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Plus, Trash2, Loader2, CheckCircle, Clock, TrendingDown, AlertCircle, Zap, ArrowRight, Mail } from 'lucide-react';
import { alertService } from '../services/api';

export default function Alerts() {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState({ productName: '', targetPrice: '', email: '' });
  const [showForm, setShowForm] = useState(false);

  useEffect(() => { fetchAlerts(); }, []);

  const fetchAlerts = async () => {
    try {
      const res = await alertService.getAlerts();
      setAlerts(res.data);
    } catch { /* silent */ }
    finally { setLoading(false); }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    setCreating(true);
    try {
      const res = await alertService.createAlert({
        productName: form.productName,
        targetPrice: parseFloat(form.targetPrice),
        email: form.email,
      });
      setAlerts([res.data, ...alerts]);
      setForm({ productName: '', targetPrice: '', email: '' });
      setShowForm(false);
    } catch {
      alert('Network failure — unable to establish alert terminal.');
    } finally { setCreating(false); }
  };

  const handleDelete = async (id) => {
    await alertService.deleteAlert(id);
    setAlerts(alerts.filter(a => a.id !== id));
  };

  if (loading) return (
    <div className="container flex flex-col items-center justify-center min-h-[70vh]">
      <Loader2 className="w-16 h-16 animate-spin text-primary mb-6" />
      <p className="text-[10px] uppercase font-black tracking-[0.2em] text-primary animate-pulse">Accessing Surveillance Network...</p>
    </div>
  );

  return (
    <div className="relative overflow-hidden min-h-screen">
      {/* Background Shapes */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-30">
        <div className="absolute top-[10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-primary/10 blur-[150px] animate-[pulse-glow_8s_infinite]" style={{ animationDelay: '-2s' }}></div>
        <div className="absolute bottom-[10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-secondary/10 blur-[150px] animate-[pulse-glow_12s_infinite]"></div>
      </div>
      
      {/* Grid Overlay */}
      <div className="absolute inset-0 -z-10 opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(var(--primary) 0.5px, transparent 0.5px)', backgroundSize: '30px 30px' }}></div>

      <div className="container py-16 max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border-primary-glow/30 mb-6 group cursor-pointer relative overflow-hidden">
               <div className="absolute top-0 left-0 w-full h-[500%] bg-gradient-to-b from-primary/10 to-transparent animate-[scanning_4s_infinite] pointer-events-none"></div>
               <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Surveillance Module Active</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black mb-3 tracking-tighter"><span className="text-gradient-primary">Price Surveillance</span></h1>
            <p className="text-text-muted text-lg max-w-xl italic">Deploy autonomous agents to monitor market fluctuations and execute notifications.</p>
          </motion.div>
          
          <motion.button
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => setShowForm(!showForm)}
            className="btn-pro btn-pro-primary h-[60px] px-8 text-sm"
          >
            <Plus className="w-5 h-5 mr-3 inline-block" /> Deploy Agent
          </motion.button>
        </div>

        <AnimatePresence>
          {showForm && (
            <motion.form
              initial={{ opacity: 0, y: -20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.98 }}
              onSubmit={handleCreate}
              className="card-pro mb-12 !border-primary/20 bg-primary/5"
            >
              <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                <Bell className="w-48 h-48 text-primary" />
              </div>
              
              <div className="flex items-center gap-5 mb-10 relative">
                <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center border-primary-glow/50">
                  <Zap className="text-primary w-7 h-7 animate-pulse" />
                </div>
                <div>
                  <h3 className="text-3xl font-black tracking-tight">Configure Tracker</h3>
                  <p className="text-[10px] text-text-muted font-black uppercase tracking-[0.2em] mt-1">Define target threshold and channel</p>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-8 relative">
                <div className="space-y-4">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-text-muted">Target Product</label>
                  <input
                    required
                    className="input-pro !bg-surface-elevated/40"
                    placeholder="e.g. MacBook Pro M4"
                    value={form.productName}
                    onChange={e => setForm({ ...form, productName: e.target.value })}
                  />
                </div>
                <div className="space-y-4">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-text-muted">Threshold Price (₹)</label>
                  <div className="relative group">
                    <span className="absolute left-5 top-1/2 -translate-y-1/2 text-text-muted font-black text-lg">₹</span>
                    <input
                      type="number" required min="1"
                      className="input-pro pl-12 !bg-surface-elevated/40"
                      placeholder="55000"
                      value={form.targetPrice}
                      onChange={e => setForm({ ...form, targetPrice: e.target.value })}
                    />
                  </div>
                </div>
                <div className="space-y-4">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-text-muted">Transmission Channel</label>
                  <div className="relative group">
                    <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-text-muted w-5 h-5 group-focus-within:text-primary transition-colors" />
                    <input
                      type="email" required
                      className="input-pro pl-14 !bg-surface-elevated/40"
                      placeholder="operator@system.ai"
                      value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              <div className="flex gap-5 mt-10 relative">
                <button type="submit" disabled={creating} className="btn-pro btn-pro-primary h-[54px] min-w-[200px]">
                  {creating ? <Loader2 className="animate-spin w-5 h-5 mx-auto" /> : <><Bell className="w-4 h-4 mr-2 inline-block" /> Activate Agent</>}
                </button>
                <button type="button" onClick={() => setShowForm(false)} className="btn-pro !border-white/10 hover:!border-white/30 h-[54px] px-8 text-text-muted hover:text-white transition-colors">
                  Abort Mission
                </button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>

        <div className="grid lg:grid-cols-2 gap-8">
          {alerts.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="lg:col-span-2 card-pro !bg-surface-elevated/20 !border-dashed border-white/10 py-32 flex flex-col items-center justify-center text-center"
            >
              <div className="w-24 h-24 rounded-full glass flex items-center justify-center mb-8 shadow-[0_0_30px_rgba(0,0,0,0.5)]">
                <Bell className="w-10 h-10 text-white/30" />
              </div>
              <h3 className="text-3xl font-black mb-3">No Agents Deployed</h3>
              <p className="text-text-muted max-w-sm italic">You currently have no active surveillance agents. Click "Deploy Agent" above to establish your first monitor.</p>
            </motion.div>
          ) : (
            <AnimatePresence mode="popLayout">
              {alerts.map((alert, i) => (
                <motion.div
                  key={alert.id} layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: i * 0.05 }}
                  className={`card-pro group flex flex-col pt-8 pb-10 px-8 ${
                    alert.triggered ? '!border-green-500/30' : ''
                  }`}
                >
                  <div className="flex items-start justify-between mb-10">
                    <div className="flex items-center gap-5">
                      <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg ${
                        alert.triggered ? 'glass border-green-500/30 text-green-400' : 'glass border-primary-glow/30 text-primary group-hover:border-primary-glow transition-colors'
                      }`}>
                        {alert.triggered ? <CheckCircle className="w-8 h-8" /> : <Clock className="w-8 h-8 animate-pulse" />}
                      </div>
                      <div>
                        <p className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] mb-1">Target Identified</p>
                        <h4 className="font-black text-2xl tracking-tighter group-hover:text-primary transition-colors">{alert.productName}</h4>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDelete(alert.id)}
                      className="w-10 h-10 flex items-center justify-center rounded-xl glass border-white/5 text-text-muted hover:text-red-400 hover:border-red-400/30 transition-all"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-5 mt-auto">
                    <div className="glass p-5 rounded-2xl group-hover:border-white/10 transition-colors">
                      <p className="text-[9px] font-black text-text-muted uppercase tracking-[0.2em] mb-2">Target Index</p>
                      <div className="flex items-center gap-2 text-white">
                        <TrendingDown className="w-4 h-4 text-primary" />
                        <span className="font-black text-xl">₹{alert.targetPrice?.toLocaleString()}</span>
                      </div>
                    </div>
                    <div className="glass p-5 rounded-2xl group-hover:border-white/10 transition-colors">
                      <p className="text-[9px] font-black text-text-muted uppercase tracking-[0.2em] mb-2">Status</p>
                      <span className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest ${
                        alert.triggered ? 'bg-green-500/20 text-green-400' : 'bg-primary/20 text-primary'
                      }`}>
                        {alert.triggered ? <><CheckCircle className="w-3 h-3" /> Triggered</> : <><Loader2 className="w-3 h-3 animate-spin" /> Live</>}
                      </span>
                    </div>
                  </div>

                  {alert.triggered && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                      className="mt-8 p-5 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-between"
                    >
                      <div className="flex items-center gap-4">
                        <AlertCircle className="text-green-400 w-6 h-6 shrink-0" />
                        <p className="text-sm font-bold text-green-400 tracking-tight">Target reached! Report sent to registered transmission channel.</p>
                      </div>
                      <ArrowRight className="text-green-400 w-5 h-5 shrink-0" />
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </div>
      </div>
    </div>
  );
}
