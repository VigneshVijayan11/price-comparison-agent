import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, User, ArrowRight, Loader2, Sparkles, ShieldCheck } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../services/api';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const response = await authService.login({ username, password });
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('username', response.data.username);
      localStorage.setItem('role', response.data.role);
      navigate('/');
    } catch (err) {
      setError(err.response?.data || 'Access Denied: Invalid Authentication Token.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-[90vh] flex items-center justify-center overflow-hidden py-20">
      {/* Dynamic Background */}
      <div className="absolute inset-0 -z-10 bg-[#020205]">
        <div className="absolute top-[20%] left-[10%] w-[40%] h-[40%] rounded-full bg-primary/20 blur-[120px] float-anim"></div>
        <div className="absolute bottom-[20%] right-[10%] w-[40%] h-[40%] rounded-full bg-secondary/15 blur-[120px] float-anim" style={{ animationDelay: '-4s' }}></div>
        <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-[0.03] bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:32px_32px]"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        className="card w-full max-w-md p-10 backdrop-blur-2xl bg-surface/30 border-primary/20 shadow-2xl shadow-primary/5 relative"
      >
        <div className="absolute -top-12 left-1/2 -translate-x-1/2">
           <div className="w-24 h-24 rounded-3xl bg-surface border border-primary/30 flex items-center justify-center shadow-2xl relative group">
              <div className="absolute inset-0 bg-primary/20 blur-xl opacity-50 group-hover:opacity-100 transition-opacity"></div>
              <ShieldCheck className="w-12 h-12 text-primary relative z-10" />
           </div>
        </div>

        <div className="text-center mt-12 mb-10">
          <span className="text-[10px] font-black tracking-[0.3em] text-primary uppercase mb-3 block">Secured Access</span>
          <h1 className="text-4xl font-black tracking-tight mb-3">Portal <span className="text-gradient-primary">Sync</span></h1>
          <p className="text-text-muted text-sm italic font-medium">Re-establish your identity to resume market surveillance.</p>
        </div>

        {error && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }} 
            animate={{ opacity: 1, height: 'auto' }}
            className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-bold text-center mb-6"
          >
            {error}
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-text-muted ml-1">Node Identifier</label>
            <div className="relative group">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted w-4 h-4 group-focus-within:text-primary transition-colors" />
              <input 
                type="text" 
                className="input-field pl-12 bg-surface-elevated/40 border-border focus:border-primary-glow" 
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
             <div className="flex justify-between items-center ml-1">
                <label className="text-[10px] font-black uppercase tracking-widest text-text-muted">Security Sequence</label>
                <Link to="#" className="text-[9px] font-black text-primary hover:underline uppercase tracking-tighter">Lost Credential?</Link>
             </div>
            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted w-4 h-4 group-focus-within:text-primary transition-colors" />
              <input 
                type="password" 
                className="input-field pl-12 bg-surface-elevated/40 border-border focus:border-primary-glow" 
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <button 
            type="submit" 
            className="btn btn-primary w-full py-5 text-lg font-black tracking-widest uppercase shadow-xl shadow-primary/20 relative overflow-hidden group/btn"
            disabled={loading}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000"></div>
            {loading ? <Loader2 className="animate-spin w-6 h-6 mx-auto" /> : (
              <span className="flex items-center justify-center gap-3">
                Initialize Login <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
              </span>
            )}
          </button>
        </form>

        <div className="mt-10 pt-8 border-t border-border/50 text-center">
            <p className="text-sm text-text-muted font-medium">
              New to the system? <Link to="/register" className="text-primary font-black hover:underline ml-1">Register Node</Link>
            </p>
        </div>
      </motion.div>
    </div>
  );
}
