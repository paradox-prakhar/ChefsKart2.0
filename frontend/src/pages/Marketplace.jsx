import { useEffect, useMemo, useState } from 'react';
import { Search, Filter, Star, Clock, MapPin, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { api } from '../api';

const Marketplace = () => {
  const [chefs, setChefs] = useState([]);
  const [query, setQuery] = useState('');

  useEffect(() => {
    let cancelled = false;
    api
      .get('/api/chefs')
      .then((res) => {
        if (cancelled) return;
        setChefs(Array.isArray(res.data) ? res.data : []);
      })
      .catch(() => {
        if (cancelled) return;
        setChefs([]);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const displayChefs = useMemo(() => {
    return chefs.map((c) => ({
      id: c.id,
      name: c.name || 'Chef',
      specialty: c.specialty || 'PRIVATE CHEF',
      price: Number.isFinite(c.price) ? c.price : null,
      rating: Number.isFinite(c.rating) ? c.rating : null,
      experience: Number.isFinite(c.experience) ? `${c.experience} Years` : '—',
      location: c.location || '—',
      image: c.image || 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=600',
      isAvailable: c.isAvailable ?? true,
      nextSlot: c.availability?.weeklySchedule?.find(d => d.slots.some(s => !s.isBooked))?.day || 'Flexible'
    }));
  }, [chefs]);

  const filteredChefs = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return displayChefs;
    return displayChefs.filter((chef) => {
      const name = (chef.name || '').toLowerCase();
      const specialty = (chef.specialty || '').toLowerCase();
      const location = (chef.location || '').toLowerCase();
      return name.includes(q) || specialty.includes(q) || location.includes(q);
    });
  }, [displayChefs, query]);

  return (
    <div className="pt-32 pb-20 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <div className="inline-block px-4 py-1.5 rounded-xl bg-[#bc5090]/10 border border-[#bc5090]/20 text-[#bc5090] text-[10px] font-black tracking-[0.3em] uppercase mb-6">
              Elite Culinary Talent
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tighter leading-[0.95]">
              <span className="text-gradient-light">The Chef</span> <br/>
              <span className="text-gradient-warm">Roster</span>
            </h1>
            <p className="text-slate-400 text-lg font-light leading-relaxed">
              Curating the world's most disciplined culinary minds for your private engagement. 
              Filter by archetype, investment level, or critique minimum.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-[#bc5090] transition-colors" />
              <input 
                type="text" 
                placeholder="Search by cuisine or chef..." 
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="pl-12 pr-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-[#bc5090]/50 transition-all w-full md:w-80"
              />
            </div>
            <button className="flex items-center gap-3 px-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-white hover:bg-white/10 transition-all">
              <Filter className="w-4 h-4" />
              <span className="text-sm font-medium">Refine Search</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredChefs.map((chef) => (
            <Link 
              to={`/profile/${chef.id}`} 
              key={chef.id}
              className="glass-card group overflow-hidden border-white/5"
            >
              <div className="h-64 bg-slate-800 relative overflow-hidden">
                <img
                  src={chef.image}
                  alt={chef.name}
                  className="absolute inset-0 w-full h-full object-cover opacity-80"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#00202e] to-transparent z-10 opacity-60"></div>
                <div className="absolute bottom-4 left-4 z-20 flex gap-2">
                  <div className="px-3 py-1 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 text-[10px] font-bold text-white flex items-center gap-1.5">
                    <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                    {chef.rating ?? '—'}
                  </div>
                  <div className="px-3 py-1 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 text-[10px] font-bold text-white flex items-center gap-1.5">
                    <Clock className="w-3 h-3 text-slate-400" />
                    {chef.experience}
                  </div>
                </div>
              </div>

              <div className="p-8">
                <div className="text-[10px] font-black tracking-[0.2em] text-[#bc5090] mb-2 uppercase opacity-80">
                  {chef.specialty}
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">
                  {chef.name}
                </h3>
                
                <div className="flex items-center gap-2 text-slate-400 text-sm mb-4">
                  <MapPin className="w-4 h-4" />
                  <span>{chef.location}</span>
                </div>

                <div className="flex items-center gap-3 mb-8">
                  <div className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5 ${chef.isAvailable ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'}`}>
                    <div className={`w-1.5 h-1.5 rounded-full animate-pulse ${chef.isAvailable ? 'bg-emerald-500' : 'bg-rose-500'}`}></div>
                    {chef.isAvailable ? 'Available Now' : 'Busy'}
                  </div>
                  {chef.isAvailable && (
                    <span className="text-slate-500 text-[10px] uppercase tracking-widest">Next: {chef.nextSlot || 'Today'}</span>
                  )}
                </div>

                <div className="flex items-center justify-between pt-6 border-t border-white/5">
                  <div>
                    <span className="text-[10px] font-bold text-slate-500 uppercase block mb-1">Session Starts From</span>
                    <span className="text-xl font-black text-white">{chef.price ? `₹${chef.price}` : '—'}</span>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-[#bc5090]/10 flex items-center justify-center group-hover:bg-[#bc5090] transition-all duration-500">
                    <ArrowRight className="w-5 h-5 text-[#bc5090] group-hover:text-white transition-all" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Marketplace;

