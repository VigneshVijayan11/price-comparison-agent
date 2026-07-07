import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, BarChart3, Star, TrendingDown, ExternalLink, ShieldCheck, Zap, Loader2, Sparkles, ArrowLeft, Heart, BellRing, Info, MessageSquare, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { productService, wishlistService, recommendationService } from '../services/api';

export default function Home() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [product, setProduct]         = useState(null);
  const [loading, setLoading]         = useState(false);
  const [error, setError]             = useState(null);
  const [recommendations, setRecs]    = useState([]);

  useEffect(() => {
    if (localStorage.getItem('token')) {
      recommendationService.get()
        .then(r => setRecs(r.data))
        .catch(() => {});
    }
  }, []);

  const handleSearch = async (e) => {
    if (e) e.preventDefault();
    if (!searchQuery.trim()) return;

    setLoading(true);
    setError(null);
    try {
      const response = await productService.search(searchQuery);
      setProduct(response.data);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch product data. Make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col">
      <AnimatePresence mode="wait">
        {!product ? (
          <Hero
            key="hero"
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            handleSearch={handleSearch}
            loading={loading}
            recommendations={recommendations}
          />
        ) : (
          <ProductResult
            key="result"
            product={product}
            onBack={() => setProduct(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function Hero({ searchQuery, setSearchQuery, handleSearch, loading, recommendations }) {
  return (
    <header className="pt-24 pb-20 relative overflow-hidden flex-1 flex flex-col justify-center">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full bg-primary/10 blur-[150px] animate-[pulse-glow_8s_infinite]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-secondary/10 blur-[150px] animate-[pulse-glow_12s_infinite]" style={{ animationDelay: '-5s' }}></div>
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 -z-10 opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(var(--primary) 0.5px, transparent 0.5px)', backgroundSize: '30px 30px' }}></div>

      <div className="container text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
        >
          <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full glass border-primary-glow/30 mb-10 group cursor-pointer relative overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-[500%] bg-gradient-to-b from-primary/10 to-transparent animate-[scanning_4s_infinite] pointer-events-none"></div>
             <Sparkles className="w-4 h-4 text-primary animate-pulse" />
             <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">Autonomous Price Surveillance v4.2</span>
          </div>
          
          <h1 className="text-6xl md:text-9xl font-black mb-10 leading-[0.95] tracking-tighter">
            Market <span className="text-gradient-primary">Intelligence</span> <br />
            Redefined.
          </h1>
          
          <p className="text-text-muted text-lg md:text-2xl max-w-2xl mx-auto mb-16 font-medium leading-relaxed italic border-l-2 border-primary-glow pl-8 ml-auto mr-auto">
            Deep-learning agents synchronized to global inventory cores. Discover arbitrage opportunities in milliseconds.
          </p>

          <form onSubmit={handleSearch} className="max-w-4xl mx-auto relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 via-secondary/20 to-primary/20 rounded-[2.5rem] blur-2xl"></div>
            <div className="relative flex flex-col md:flex-row gap-4 p-4 card-pro !p-4 !bg-surface/60">
              <div className="flex-1 flex items-center px-6 gap-5">
                <Search className="text-primary w-6 h-6" />
                <input
                  type="text"
                  placeholder="Query Global Inventory..."
                  className="w-full bg-transparent border-none outline-none py-4 text-2xl text-text font-black placeholder:text-text-muted/30 tracking-tight"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  disabled={loading}
                />
              </div>
              <button
                type="submit"
                className="btn-pro btn-pro-primary h-[70px] min-w-[220px]"
                disabled={loading || !searchQuery.trim()}
              >
                {loading ? <Loader2 className="animate-spin w-8 h-8" /> : (
                  <span className="flex items-center gap-3">
                     Initialize <ArrowLeft className="w-6 h-6 rotate-180" />
                  </span>
                )}
              </button>
            </div>
          </form>

          <div className="mt-12 flex flex-wrap justify-center gap-4 text-[10px] font-black text-text-muted uppercase tracking-widest">
            <span className="text-primary-glow">Hot Signals:</span>
            {['MacBook Air M3', 'Sony XM5', 'PS5 Pro', 'RTX 5090'].map(item => (
              <button
                key={item}
                onClick={() => setSearchQuery(item)}
                className="px-5 py-2 glass hover:border-primary transition-all duration-500 hover:text-primary rounded-lg group"
              >
                <span className="opacity-60 group-hover:opacity-100">{item}</span>
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </header>
  );
}

function ProductResult({ product, onBack }) {
  const [history, setHistory] = useState([]);
  const [targetPrice, setTargetPrice] = useState(55000);
  const recommendation = product.reviewSummaries?.[0]?.summary || "Analyzing global market signals...";

  const handleAddToWishlist = async (price = null) => {
    try {
      await wishlistService.add({
        productId: product.id,
        productName: product.name,
        targetPrice: price
      });
      alert('Node saved to Vault successfully.');
    } catch (e) {
      alert(e.response?.data || 'Failed to authorize sequence.');
    }
  };

  useEffect(() => {
    if (product.id) {
      productService.getHistory(product.id)
        .then(res => {
          const data = res.data.reverse().map((h) => ({
            name: new Date(h.recordedAt).toLocaleDateString(),
            price: h.price,
          }));
          setHistory(data);
        })
        .catch(console.error);
    }
  }, [product.id]);

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
      className="container py-16"
    >
      <button onClick={onBack} className="flex items-center gap-4 text-text-muted hover:text-primary font-black uppercase tracking-widest text-[10px] mb-12 group transition-all">
        <div className="w-10 h-10 glass flex items-center justify-center rounded-xl group-hover:border-primary-glow">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        </div>
        Exit Report
      </button>

      <div className="grid lg:grid-cols-12 gap-10">
        {/* Main Content Pane */}
        <div className="lg:col-span-8 flex flex-col gap-10">
          <div className="card-pro relative bg-gradient-to-br from-surface to-surface-elevated">
            <div className="absolute top-0 right-0 p-12 opacity-[0.03] pointer-events-none">
              <Activity className="w-72 h-72 text-primary" />
            </div>
            
            <div className="flex flex-col gap-10 relative">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-4">
                     <span className="glass border-primary-glow/50 text-primary text-[9px] font-black px-3 py-1 rounded tracking-[0.2em] uppercase">Authenticated Index</span>
                     <div className="flex gap-1">
                        {[1,2,3,4,5].map(i => <div key={i} className="w-1 h-3 bg-primary/20 rounded-full"></div>)}
                     </div>
                  </div>
                  <h2 className="text-4xl md:text-7xl font-black tracking-tighter leading-tight">{product.name}</h2>
                </div>
                <button 
                  onClick={() => handleAddToWishlist()}
                  className="btn-pro btn-pro-primary !bg-secondary !shadow-secondary-glow/40"
                >
                  <Heart className="w-5 h-5 fill-current" /> Save Node
                </button>
              </div>

              {/* AI Strategic Analysis */}
              <div className="glass border-primary-glow/20 p-8 rounded-3xl relative overflow-hidden group">
                <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent opacity-40 group-hover:opacity-100 transition-opacity"></div>
                <div className="flex items-center gap-4 mb-6">
                   <div className="w-8 h-8 rounded-lg bg-primary-glow/20 flex items-center justify-center">
                      <Sparkles className="w-4 h-4 text-primary" />
                   </div>
                   <h3 className="text-sm font-black uppercase tracking-widest text-primary">Strategic AI Verdict</h3>
                </div>
                <p className="text-2xl font-medium leading-relaxed tracking-tight text-white/90 italic">
                  "{recommendation}"
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="glass !bg-white/[0.02] p-8 rounded-3xl">
                   <h4 className="text-[10px] font-black uppercase tracking-widest text-text-muted mb-8 border-b border-white/5 pb-4">Core Specifications</h4>
                   <div className="grid gap-4">
                      {Object.entries(product.specifications || {}).map(([key, val]) => (
                        <div key={key} className="flex justify-between items-center group">
                           <span className="text-sm text-text-muted group-hover:text-white transition-colors">{key}</span>
                           <span className="font-bold text-sm bg-white/5 px-3 py-1 rounded-lg border border-white/5">{val}</span>
                        </div>
                      ))}
                   </div>
                </div>
                <div className="glass !bg-white/[0.02] p-8 rounded-3xl flex flex-col items-center">
                   <div className="w-16 h-16 glass rounded-2xl flex items-center justify-center mb-6">
                      <BarChart3 className="w-8 h-8 text-primary" />
                   </div>
                   <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary mb-2">Price Velocity</span>
                   <div className="text-4xl font-black mb-8">DOWNWARD</div>
                   <div className="h-24 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                         <AreaChart data={history}>
                            <defs>
                               <linearGradient id="gPrimary" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3}/>
                                  <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
                               </linearGradient>
                            </defs>
                            <Area type="monotone" dataKey="price" stroke="var(--primary)" fillOpacity={1} fill="url(#gPrimary)" strokeWidth={3} />
                         </AreaChart>
                      </ResponsiveContainer>
                   </div>
                </div>
              </div>
            </div>
          </div>

          <div className="card-pro">
             <div className="flex items-center justify-between mb-12">
                <h3 className="text-3xl font-black tracking-tighter">Market Arbitrage</h3>
                <div className="flex items-center gap-3">
                   <span className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_8px_var(--primary-glow)]"></span>
                   <span className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em]">Signal Active</span>
                </div>
             </div>
             <div className="flex flex-col gap-2">
                {product.offers?.map((offer, i) => (
                  <div key={i} className="group glass p-6 rounded-2xl flex flex-col md:flex-row items-center gap-8 hover:bg-white/[0.03] transition-all border-none hover:border-solid hover:border-white/10 hover:shadow-2xl">
                     <div className="flex-1">
                        <span className="text-[9px] font-black text-text-muted uppercase tracking-widest block mb-2">{offer.storeName} Dashboard</span>
                        <div className="text-2xl font-black text-white group-hover:text-primary transition-colors">{offer.currency}{offer.price.toLocaleString()}</div>
                     </div>
                     <div className="flex items-center gap-10">
                        <div className="flex flex-col">
                           <span className="text-[9px] font-black text-text-muted uppercase mb-1">Reputation</span>
                           <div className="flex items-center gap-1.5 text-secondary font-black text-xs">
                              <Star className="w-3 h-3 fill-current" /> {offer.rating}
                           </div>
                        </div>
                        <a href={offer.productUrl} target="_blank" rel="noreferrer" className="btn-pro btn-pro-primary !py-3 !px-8 !text-xs">
                           Unlock Deal
                        </a>
                     </div>
                  </div>
                ))}
             </div>
          </div>
        </div>

        {/* Right Side HUD */}
        <div className="lg:col-span-4 flex flex-col gap-10">
          <div className="card-pro !border-secondary-glow/20 !bg-secondary-glow/5">
             <h4 className="flex items-center gap-4 text-xl font-black mb-8">
                <div className="w-10 h-10 glass rounded-xl flex items-center justify-center">
                   <Zap className="w-5 h-5 text-secondary" />
                </div>
                Signal Stream
             </h4>
             <div className="flex flex-col gap-8">
                {[
                  { title: 'Best Entry Point', desc: 'Lowest historical price identified at Amazon.' },
                  { title: 'Logistics Edge', desc: 'Croma offers instant same-day retrieval.' },
                  { title: 'Trust Score', desc: 'Vendor maintains 4.8★ aggregated rating.' }
                ].map((s, i) => (
                  <div key={i} className="flex gap-4 group">
                     <div className="w-8 h-8 rounded-lg glass flex items-center justify-center shrink-0 font-black text-xs group-hover:text-secondary group-hover:border-secondary-glow transition-all">{i+1}</div>
                     <div>
                        <h5 className="font-bold text-sm mb-1">{s.title}</h5>
                        <p className="text-xs text-text-muted leading-relaxed">{s.desc}</p>
                     </div>
                  </div>
                ))}
             </div>
          </div>

          <div className="card-pro !border-dashed !bg-transparent border-white/10 group">
             <div className="flex items-center justify-between mb-8">
                <h4 className="text-xl font-black uppercase tracking-tight">Active Monitor</h4>
                <BellRing className="text-primary w-6 h-6 animate-pulse" />
             </div>
             <p className="text-xs text-text-muted leading-relaxed mb-8">Set your target threshold. Our background agent will transmit a priority pulse upon match.</p>
             <div className="flex flex-col gap-4">
                <div className="input-pro flex items-center gap-4 !p-0 overflow-hidden glass border-white/5 group-focus-within:border-primary">
                   <span className="text-text-muted font-black px-6 border-r border-white/5 py-4">₹</span>
                   <input 
                     type="number" 
                     className="bg-transparent border-none outline-none font-black text-xl w-full" 
                     value={targetPrice}
                     onChange={(e) => setTargetPrice(e.target.value ? parseFloat(e.target.value) : '')}
                   />
                </div>
                <button 
                  onClick={() => handleAddToWishlist(targetPrice)}
                  className="btn-pro btn-pro-primary w-full"
                >
                  Activate Surveillance
                </button>
             </div>
          </div>
          
          <div className="card-pro bg-primary/5 border-primary/20">
             <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 glass rounded-2xl flex items-center justify-center">
                   <ShieldCheck className="text-primary w-6 h-6" />
                </div>
                <div>
                   <h4 className="font-black">Deep Logic Report</h4>
                   <p className="text-[10px] text-text-muted font-bold uppercase">Confidence: 98.4%</p>
                </div>
             </div>
             <div className="flex flex-col gap-4">
                <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-text-muted">
                   <span>Value Ratio</span>
                   <span className="text-primary">Master Class</span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                   <motion.div initial={{ width: 0 }} animate={{ width: '92%' }} className="h-full bg-primary shadow-[0_0_15px_var(--primary-glow)]"></motion.div>
                </div>
                <p className="text-[11px] text-text-muted italic leading-relaxed pt-2">"High-fidelity arbitrage opportunity detected. The historical price variance suggests an optimal entry window."</p>
             </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
