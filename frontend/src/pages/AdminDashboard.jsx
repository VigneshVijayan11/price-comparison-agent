import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Trash2, BarChart3, ShoppingCart, MessageSquare, Loader2, Shield, AlertTriangle, Fingerprint, Database, Activity, Cpu, Cloud, Globe } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { adminService } from '../services/api';
import { useNavigate } from 'react-router-dom';

const MOCK_ACTIVITY = [
  { time: '00:00', load: 32, traffic: 45 },
  { time: '04:00', load: 28, traffic: 38 },
  { time: '08:00', load: 65, traffic: 72 },
  { time: '12:00', load: 88, traffic: 95 },
  { time: '16:00', load: 72, traffic: 84 },
  { time: '20:00', load: 45, traffic: 63 },
  { time: '23:59', load: 35, traffic: 51 },
];

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    Promise.all([adminService.getStats(), adminService.getUsers()])
      .then(([s, u]) => { setStats(s.data); setUsers(u.data); })
      .catch(err => {
        if (err.response?.status === 403) {
          setError('Access denied. High-level authorization required.');
        } else {
          setError('Failed to load system-level telemetry.');
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Initialize permanent deletion of this user identity?')) return;
    await adminService.deleteUser(id);
    setUsers(users.filter(u => u.id !== id));
  };

  if (loading) return (
    <div className="container py-32 flex flex-col items-center justify-center min-h-[60vh]">
      <Loader2 className="w-16 h-16 animate-spin text-primary mb-4" />
      <p className="loading-text">Deciphering Platform Telemetry...</p>
    </div>
  );

  if (error) return (
    <div className="container py-32 flex flex-col items-center text-center">
      <div className="w-20 h-20 rounded-full bg-red-500/10 flex items-center justify-center mb-8 border border-red-500/20 shadow-2xl shadow-red-500/10">
        <AlertTriangle className="w-10 h-10 text-red-400" />
      </div>
      <h2 className="text-3xl font-black mb-4">Unauthorized Access</h2>
      <p className="text-text-muted max-w-sm mb-10 text-lg">{error}</p>
      <button onClick={() => navigate('/')} className="btn btn-primary px-10 py-4 font-black">Return Home</button>
    </div>
  );

  const statCards = [
    { label: 'Platform Nodes',    value: stats?.totalUsers,    icon: Users,        color: 'text-primary',   bg: 'bg-primary-light',   desc: 'Total registered identity cores' },
    { label: 'Active Monitors', value: stats?.totalWishlists, icon: ShoppingCart, color: 'text-secondary', bg: 'bg-secondary-light', desc: 'Inventory tracking persistence' },
    { label: 'AI Cycles',  value: stats?.totalChats,    icon: MessageSquare, color: 'text-accent',    bg: 'bg-accent-light',    desc: 'Bilateral intelligence sessions' },
  ];

  return (
    <div className="relative overflow-hidden min-h-screen">
      {/* Background Shapes */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-30">
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full bg-primary/10 blur-[150px] float-anim"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-secondary/10 blur-[150px] float-anim" style={{ animationDelay: '-5s' }}></div>
      </div>

      <div className="container py-16">
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           animate={{ opacity: 1, scale: 1 }}
           className="mb-16"
        >
          <span className="px-4 py-1.5 rounded-lg bg-primary-light text-primary text-[10px] font-black uppercase tracking-widest mb-4 inline-block border border-primary-glow">
            ADMINISTRATIVE CONSOLE
          </span>
          <h1 className="text-4xl md:text-6xl font-black mb-3"><span className="text-gradient-primary">Platform Overlord</span></h1>
          <p className="text-text-muted text-lg max-w-2xl">High-level synchronization of decentralized user nodes and market tracking intelligence.</p>
        </motion.div>

        {/* Stats */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {statCards.map(({ label, value, icon: Icon, color, bg, desc }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="card group p-10 bg-gradient-to-br from-surface to-surface-light flex flex-col relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-6 opacity-5 pointer-events-none group-hover:scale-125 group-hover:opacity-10 transition-all duration-700">
                 <Icon className={`w-32 h-32 ${color}`} />
              </div>

              <div className="flex items-center gap-5 mb-8">
                <div className={`w-14 h-14 rounded-2xl ${bg} flex items-center justify-center shadow-lg`}>
                  <Icon className={`w-7 h-7 ${color}`} />
                </div>
                <div>
                  <p className="text-xs font-black text-text-muted uppercase tracking-widest mb-0.5">{label}</p>
                  <p className="text-4xl font-black text-text tracking-tight group-hover:text-primary transition-colors">{value ?? 0}</p>
                </div>
              </div>
              <p className="text-xs text-text-muted italic mt-auto border-t border-border/50 pt-4 leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-10 mb-16">
          {/* Main Analytics View */}
          <motion.div
             initial={{ opacity: 0, y: 30 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.3 }}
             className="lg:col-span-2 card p-10"
          >
            <div className="flex items-center justify-between mb-10">
               <div>
                  <h2 className="text-2xl font-black mb-1">System Throughput</h2>
                  <p className="text-xs text-text-muted font-bold uppercase tracking-widest">Real-time Data Signal Intensity</p>
               </div>
               <div className="flex gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_var(--primary-glow)]"></div>
                    <span className="text-[10px] font-bold text-text-muted uppercase">Core Load</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-secondary shadow-[0_0_8px_var(--secondary-glow)]"></div>
                    <span className="text-[10px] font-bold text-text-muted uppercase">Traffic</span>
                  </div>
               </div>
            </div>
            
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={MOCK_ACTIVITY}>
                  <defs>
                    <linearGradient id="primaryGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="secondaryGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--secondary)" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="var(--secondary)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis dataKey="time" stroke="rgba(255,255,255,0.3)" fontSize={10} tickLine={false} axisLine={false} />
                  <YAxis stroke="rgba(255,255,255,0.3)" fontSize={10} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ background: '#1c1c1f', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                    itemStyle={{ fontSize: '12px', fontWeight: 'bold' }}
                  />
                  <Area type="monotone" dataKey="load" stroke="var(--primary)" fillOpacity={1} fill="url(#primaryGradient)" strokeWidth={3} />
                  <Area type="monotone" dataKey="traffic" stroke="var(--secondary)" fillOpacity={1} fill="url(#secondaryGradient)" strokeWidth={3} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Infrastructure Health */}
          <motion.div
             initial={{ opacity: 0, y: 30 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.4 }}
             className="card p-10 flex flex-col"
          >
            <h2 className="text-xl font-black mb-8 border-b border-border pb-4">Infrastructure</h2>
            <div className="space-y-8 flex-1">
               <div className="flex items-center gap-5">
                  <div className="w-12 h-12 rounded-2xl bg-surface-elevated flex items-center justify-center border border-border">
                    <Cpu className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-text-muted mb-2">
                       <span>Database Cluster</span>
                       <span className="text-primary">Healthy</span>
                    </div>
                    <div className="h-1.5 w-full bg-surface-elevated rounded-full overflow-hidden">
                       <motion.div initial={{ width: 0 }} animate={{ width: '85%' }} className="h-full bg-primary"></motion.div>
                    </div>
                  </div>
               </div>

               <div className="flex items-center gap-5">
                  <div className="w-12 h-12 rounded-2xl bg-surface-elevated flex items-center justify-center border border-border">
                    <Cloud className="w-6 h-6 text-secondary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-text-muted mb-2">
                       <span>AI Sync Engine</span>
                       <span className="text-secondary">Synced</span>
                    </div>
                    <div className="h-1.5 w-full bg-surface-elevated rounded-full overflow-hidden">
                       <motion.div initial={{ width: 0 }} animate={{ width: '92%' }} className="h-full bg-secondary"></motion.div>
                    </div>
                  </div>
               </div>

               <div className="flex items-center gap-5">
                  <div className="w-12 h-12 rounded-2xl bg-surface-elevated flex items-center justify-center border border-border">
                    <Globe className="w-6 h-6 text-accent" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-text-muted mb-2">
                       <span>Market Scrapers</span>
                       <span className="text-accent">Active</span>
                    </div>
                    <div className="h-1.5 w-full bg-surface-elevated rounded-full overflow-hidden">
                       <motion.div initial={{ width: 0 }} animate={{ width: '78%' }} className="h-full bg-accent"></motion.div>
                    </div>
                  </div>
               </div>
            </div>
            
            <div className="mt-auto pt-8 border-t border-border flex items-center justify-between">
               <span className="text-[10px] font-black text-text-muted uppercase tracking-widest">System Uptime</span>
               <span className="text-sm font-black text-primary">99.998%</span>
            </div>
          </motion.div>
        </div>

        {/* Users Table */}
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.5 }}
           className="card bg-surface-light/30 border-border p-10"
        >
          <div className="flex items-center gap-4 mb-10">
             <div className="w-12 h-12 rounded-2xl bg-surface-elevated flex items-center justify-center shadow-xl">
                <Database className="w-6 h-6 text-primary" />
             </div>
             <div>
                <h2 className="text-2xl font-black tracking-tight">Node Directory</h2>
                <p className="text-xs text-text-muted font-bold uppercase tracking-widest">Authenticated Identity Cores</p>
             </div>
          </div>

          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full text-left whitespace-nowrap">
              <thead>
                <tr className="border-b border-border text-text-muted text-[10px] font-black uppercase tracking-[0.2em]">
                  <th className="pb-6">Signature</th>
                  <th className="pb-6">Handle</th>
                  <th className="pb-6">Network Address</th>
                  <th className="pb-6">Access Layer</th>
                  <th className="pb-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50">
                <AnimatePresence mode="popLayout">
                  {users.map(user => (
                    <motion.tr
                      key={user.id}
                      layout
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="group hover:bg-surface-elevated/40 transition-all"
                    >
                      <td className="py-6 px-2">
                         <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-black text-xs border border-primary/20">
                               {user.name?.charAt(0).toUpperCase()}
                            </div>
                            <span className="font-black text-sm text-text group-hover:text-primary transition-colors">{user.name}</span>
                         </div>
                      </td>
                      <td className="py-6 text-sm font-bold text-text-muted italic">@{user.username}</td>
                      <td className="py-6 text-sm text-text-muted font-medium">{user.email}</td>
                      <td className="py-6">
                        <span className={`px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest border ${
                          user.role === 'ROLE_ADMIN'
                            ? 'bg-primary-light text-primary border-primary/30'
                            : 'bg-surface-elevated text-text-muted border-border'
                        }`}>
                          {user.role?.replace('ROLE_', '') || 'CORE USER'}
                        </span>
                      </td>
                      <td className="py-6 text-right">
                        {user.role !== 'ROLE_ADMIN' && (
                          <button
                            onClick={() => handleDelete(user.id)}
                            className="p-3 rounded-xl bg-surface-elevated border border-border text-text-muted hover:text-red-400 hover:border-red-400/30 hover:shadow-xl transition-all"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

