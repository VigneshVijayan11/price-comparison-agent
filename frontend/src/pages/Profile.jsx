import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Lock, Save, Loader2, Bell, Shield, KeyRound, Settings2, Fingerprint } from 'lucide-react';
import { userService } from '../services/api';

export default function Profile() {
  const [profile, setProfile] = useState({ name: '', email: '', username: '' });
  const [settings, setSettings] = useState({ emailNotifications: true, priceAlertEnabled: true });
  const [passwords, setPasswords] = useState({ currentPassword: '', newPassword: '' });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState({ type: '', text: '' });

  useEffect(() => {
    Promise.all([userService.getProfile(), userService.getSettings()])
      .then(([p, s]) => { setProfile(p.data); setSettings(s.data); })
      .catch(() => setMsg({ type: 'error', text: 'Failed to load profile intelligence.' }))
      .finally(() => setLoading(false));
  }, []);

  const saveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await userService.updateProfile({ name: profile.name, email: profile.email });
      setMsg({ type: 'success', text: 'Profile intelligence updated successfully.' });
    } catch {
      setMsg({ type: 'error', text: 'Critical failure updating profile.' });
    } finally { setSaving(false); setTimeout(() => setMsg({type:'', text:''}), 3000); }
  };

  const savePassword = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await userService.changePassword(passwords);
      setMsg({ type: 'success', text: 'Security credentials updated.' });
      setPasswords({ currentPassword: '', newPassword: '' });
    } catch {
      setMsg({ type: 'error', text: 'Incorrect authentication token (Current Password).' });
    } finally { setSaving(false); setTimeout(() => setMsg({type:'', text:''}), 3000); }
  };

  if (loading) return (
    <div className="container py-32 flex flex-col items-center justify-center min-h-[60vh]">
      <Loader2 className="w-16 h-16 animate-spin text-primary mb-4" />
      <p className="loading-text">Synchronizing User Data...</p>
    </div>
  );

  return (
    <div className="relative overflow-hidden min-h-screen">
      {/* Background Shapes */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-30">
        <div className="absolute top-[10%] left-[-20%] w-[60%] h-[60%] rounded-full bg-primary/10 blur-[150px] float-anim"></div>
        <div className="absolute bottom-[0%] right-[-20%] w-[60%] h-[60%] rounded-full bg-secondary/10 blur-[150px] float-anim" style={{ animationDelay: '-3s' }}></div>
      </div>

      <div className="container py-16 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-12"
        >
          <span className="px-4 py-1.5 rounded-lg bg-primary-light text-primary text-[10px] font-black uppercase tracking-widest mb-4 inline-block border border-primary-glow">
            COMMAND CENTER
          </span>
          <h1 className="text-4xl md:text-6xl font-black mb-3"><span className="text-gradient-primary">Account Intelligence</span></h1>
          <p className="text-text-muted text-lg max-w-2xl">Refine your identity and optimize your notification engine for peak performance.</p>
        </motion.div>

        {msg.text && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mb-10 p-5 rounded-2xl border backdrop-blur-xl flex items-center justify-center gap-3 font-bold text-sm ${
              msg.type === 'success'
                ? 'bg-green-500/10 border-green-500/30 text-green-400'
                : 'bg-red-500/10 border-red-500/30 text-red-400'
            }`}
          >
            {msg.type === 'success' ? <Shield className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
            {msg.text}
          </motion.div>
        )}

        <div className="grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-3 flex flex-col gap-8">
            {/* Profile Info */}
            <motion.form
              initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}
              onSubmit={saveProfile}
              className="card bg-gradient-to-br from-surface to-surface-light p-8 flex flex-col"
            >
              <div className="flex items-center gap-4 mb-10">
                <div className="w-12 h-12 rounded-2xl bg-primary-light flex items-center justify-center">
                  <Fingerprint className="text-primary w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-black tracking-tight">Identity Matrix</h2>
                  <p className="text-xs text-text-muted font-bold uppercase tracking-widest">Public & Private Attributes</p>
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div className="flex flex-col gap-3">
                  <label className="text-[10px] font-black uppercase tracking-widest text-text-muted">Display Name</label>
                  <div className="relative group">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted w-4 h-4 group-focus-within:text-primary transition-colors" />
                    <input
                      className="input-field pl-12 bg-surface-elevated/40 border-border focus:border-primary-glow"
                      value={profile.name}
                      onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                      placeholder="Enter legal name"
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-3">
                  <label className="text-[10px] font-black uppercase tracking-widest text-text-muted">System Handle</label>
                  <input className="input-field opacity-40 cursor-not-allowed bg-surface-elevated/20 border-dashed" value={`@${profile.username}`} disabled />
                </div>
                <div className="flex flex-col gap-3 md:col-span-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-text-muted">Encrypted Email Address</label>
                  <div className="relative group">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted w-4 h-4 group-focus-within:text-primary transition-colors" />
                    <input
                      type="email"
                      className="input-field pl-12 bg-surface-elevated/40 border-border focus:border-primary-glow"
                      value={profile.email}
                      onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                    />
                  </div>
                </div>
              </div>
              <button type="submit" disabled={saving} className="btn btn-primary w-max mt-10 px-8 py-4 shadow-xl">
                {saving ? <Loader2 className="animate-spin w-5 h-5" /> : <><Save className="w-5 h-5" /> Commit Changes</>}
              </button>
            </motion.form>

            {/* Change Password */}
            <motion.form
              initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}
              onSubmit={savePassword}
              className="card bg-gradient-to-br from-surface to-surface-light p-8 flex flex-col"
            >
              <div className="flex items-center gap-4 mb-10">
                <div className="w-12 h-12 rounded-2xl bg-secondary-light flex items-center justify-center">
                  <KeyRound className="text-secondary w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-black tracking-tight">Security Protocol</h2>
                  <p className="text-xs text-text-muted font-bold uppercase tracking-widest">Multi-layer Encryption</p>
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div className="flex flex-col gap-3">
                  <label className="text-[10px] font-black uppercase tracking-widest text-text-muted">Legacy Passcode</label>
                  <input
                    type="password" className="input-field bg-surface-elevated/40 border-border"
                    value={passwords.currentPassword}
                    onChange={(e) => setPasswords({ ...passwords, currentPassword: e.target.value })}
                    placeholder="Current credential"
                  />
                </div>
                <div className="flex flex-col gap-3">
                  <label className="text-[10px] font-black uppercase tracking-widest text-text-muted">New Sequence</label>
                  <input
                    type="password" className="input-field bg-surface-elevated/40 border-border"
                    value={passwords.newPassword}
                    onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })}
                    placeholder="Complex variant"
                    minLength={6}
                  />
                </div>
              </div>
              <button type="submit" disabled={saving} className="btn btn-secondary w-max mt-10 px-8 py-4 shadow-xl">
                {saving ? <Loader2 className="animate-spin w-5 h-5" /> : <><Shield className="w-5 h-5" /> Revise Encryption</>}
              </button>
            </motion.form>
          </div>

          <div className="lg:col-span-2 space-y-8">
            {/* Notification Settings */}
            <motion.div
              initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
              className="card p-8 border-accent/20 bg-accent-light/5"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-10 h-10 rounded-xl bg-accent-light flex items-center justify-center">
                  <Settings2 className="text-accent w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-black tracking-tight">Transmission Flow</h2>
                  <p className="text-[10px] text-text-muted font-bold uppercase tracking-widest">Network Preferences</p>
                </div>
              </div>
              
              <div className="space-y-4">
                {[
                  { key: 'emailNotifications', label: 'Global Intelligence', desc: 'Sync weekly deal streams and market news' },
                  { key: 'priceAlertEnabled', label: 'Tactical Alerts', desc: 'Low-latency notifications for targeted drops' },
                ].map(({ key, label, desc }) => (
                  <div key={key} className="flex flex-col gap-4 p-5 rounded-2xl bg-surface/50 border border-border group hover:border-accent-light transition-all">
                    <div className="flex items-center justify-between">
                      <p className="font-black text-sm">{label}</p>
                      <button
                        onClick={() => {
                          const updated = { ...settings, [key]: !settings[key] };
                          setSettings(updated);
                          userService.updateSettings(updated);
                        }}
                        className={`relative w-14 h-7 rounded-full transition-all duration-500 ease-in-out ${settings[key] ? 'bg-accent' : 'bg-surface-elevated shadow-inner'}`}
                      >
                        <span className={`absolute top-1 w-5 h-5 rounded-full bg-white shadow-lg transition-all duration-500 cubic-bezier(0.68, -0.55, 0.27, 1.55) ${settings[key] ? 'left-8' : 'left-1'}`} />
                      </button>
                    </div>
                    <p className="text-sm text-text-muted leading-relaxed italic">{desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <div className="card p-8 bg-surface-elevated/20 border-dashed border-border flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-surface shadow-xl flex items-center justify-center mb-6">
                <Shield className="w-8 h-8 text-primary/40" />
              </div>
              <h4 className="font-black text-sm uppercase tracking-widest mb-3">Integrity Verified</h4>
              <p className="text-xs text-text-muted italic leading-relaxed">
                Your credentials are stored using AES-256 binary encryption. SmartPriceAI does not store raw passwords.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
