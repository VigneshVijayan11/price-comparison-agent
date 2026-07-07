import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, User, UserPlus, ArrowRight, Loader2, CreditCard, ShieldCheck } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../services/api';

export default function Register() {
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await authService.register(formData);
      setSuccess(true);
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      setError(err.response?.data || 'Identity conflict detected — Choose another handle or address.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-[90vh] flex items-center justify-center overflow-hidden py-20">
      {/* Dynamic Background */}
      <div className="absolute inset-0 -z-10 bg-[#020205]">
        <div className="absolute top-[10%] right-[10%] w-[45%] h-[45%] rounded-full bg-primary/20 blur-[130px] float-anim" style={{ animationDelay: '-2s' }}></div>
        <div className="absolute bottom-[10%] left-[10%] w-[45%] h-[45%] rounded-full bg-secondary/15 blur-[130px] float-anim"></div>
        <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-[0.03] bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px]"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        className="card w-full max-w-2xl p-10 backdrop-blur-2xl bg-surface/30 border-primary/20 shadow-2xl relative"
      >
        <div className="text-center mb-12">
          <span className="text-[10px] font-black tracking-[0.4em] text-primary uppercase mb-3 block">Initialization Sequence</span>
          <h1 className="text-4xl font-black tracking-tight mb-3">Deploy <span className="text-gradient-primary">New Node</span></h1>
          <p className="text-text-muted text-sm italic font-medium">Provision your credentials to begin autonomous market tracking.</p>
        </div>

        {error && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
            className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-bold text-center mb-10"
          >
            {error}
          </motion.div>
        )}

        {success && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
            className="p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-bold text-center mb-10 flex items-center justify-center gap-2"
          >
            <ShieldCheck className="w-5 h-5" /> Node synchronized! Relocating to login...
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-text-muted ml-1">Full Legal Name</label>
            <div className="relative group">
              <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted w-4 h-4 group-focus-within:text-primary transition-colors" />
              <input 
                type="text" 
                className="input-field pl-12 bg-surface-elevated/40 border-border focus:border-primary-glow" 
                placeholder="John Matrix"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-text-muted ml-1">System Handle</label>
            <div className="relative group">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted w-4 h-4 group-focus-within:text-primary transition-colors" />
              <input 
                type="text" 
                className="input-field pl-12 bg-surface-elevated/40 border-border focus:border-primary-glow" 
                placeholder="agent_77"
                value={formData.username}
                onChange={(e) => setFormData({...formData, username: e.target.value})}
                required
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:col-span-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-text-muted ml-1">Relay Address (Email)</label>
            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted w-4 h-4 group-focus-within:text-primary transition-colors" />
              <input 
                type="email" 
                className="input-field pl-12 bg-surface-elevated/40 border-border focus:border-primary-glow" 
                placeholder="operator@network.com"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                required
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:col-span-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-text-muted ml-1">Encryption Key</label>
            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted w-4 h-4 group-focus-within:text-primary transition-colors" />
              <input 
                type="password" 
                className="input-field pl-12 bg-surface-elevated/40 border-border focus:border-primary-glow" 
                placeholder="Minimum 8 characters"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                required
                minLength={6}
              />
            </div>
          </div>

          <button 
            type="submit" 
            className="md:col-span-2 btn btn-primary w-full py-5 text-lg font-black tracking-[0.2em] uppercase shadow-xl shadow-primary/20 group/btn"
            disabled={loading || success}
          >
            {loading ? <Loader2 className="animate-spin w-6 h-6 mx-auto" /> : (
              <span className="flex items-center justify-center gap-3">
                Authorize Registration <UserPlus className="w-5 h-5 group-hover/btn:scale-110 transition-transform" />
              </span>
            )}
          </button>
        </form>

        <div className="mt-10 pt-8 border-t border-border/50 text-center">
            <p className="text-sm text-text-muted font-medium">
              Already have an identity? <Link to="/login" className="text-primary font-black hover:underline ml-1">Resume Service</Link>
            </p>
        </div>
      </motion.div>
    </div>
  );
}
