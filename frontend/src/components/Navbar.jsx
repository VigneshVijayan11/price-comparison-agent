import React from 'react';
import { ShoppingBag, LogOut, User, Heart, MessageSquare, Bell, Shield } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();
  const token    = localStorage.getItem('token');
  const username = localStorage.getItem('username');
  const role     = localStorage.getItem('role');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    localStorage.removeItem('role');
    navigate('/login');
  };

  return (
    <nav className="glass sticky top-0 z-50 py-4 border-b border-white/5">
      <div className="container flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="bg-primary/20 p-2 rounded-xl border border-primary/30 group-hover:bg-primary transition-colors">
            <ShoppingBag className="text-primary group-hover:text-black w-6 h-6" />
          </div>
          <span className="text-2xl font-black tracking-tighter">
            Market<span className="text-primary">Intel</span>
          </span>
        </Link>

        <div className="flex items-center gap-8">
          {token ? (
            <>
              <Link to="/chat" className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-text-muted hover:text-primary transition-colors">
                <MessageSquare className="w-4 h-4" /><span>AI Chat</span>
              </Link>
              <Link to="/wishlist" className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-text-muted hover:text-primary transition-colors">
                <Heart className="w-4 h-4" /><span>Vault</span>
              </Link>
              <Link to="/alerts" className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-text-muted hover:text-primary transition-colors">
                <Bell className="w-4 h-4" /><span>Alerts</span>
              </Link>

              {role === 'ROLE_ADMIN' && (
                <Link to="/admin" className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-primary hover:text-primary-hover transition-colors">
                  <Shield className="w-4 h-4" /><span>Admin</span>
                </Link>
              )}

              <div className="flex items-center gap-4 pl-6 border-l border-white/10">
                <Link to="/profile" className="flex items-center gap-3 group">
                  <div className="w-9 h-9 rounded-xl glass border-white/5 flex items-center justify-center text-primary group-hover:border-primary transition-all">
                    <User className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-black uppercase tracking-widest">{username}</span>
                </Link>
                <button onClick={handleLogout} className="text-text-muted hover:text-red-400 p-2 rounded-lg hover:bg-red-500/10 transition-colors">
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            </>
          ) : (
            <div className="flex items-center gap-6">
              <Link to="/login" className="text-xs font-black uppercase tracking-widest text-text-muted hover:text-white transition-colors">Sign In</Link>
              <Link to="/register" className="btn-pro btn-pro-primary !py-2.5 !px-6 text-[10px]">Get Started</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
