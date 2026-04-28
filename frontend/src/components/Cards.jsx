import { Star, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import useReveal from '../hooks/useReveal';
import { useState, useEffect } from 'react';
import { api } from '../api';

const Card = ({ chef, index }) => {
  const [ref, isVisible] = useReveal({ threshold: 0.1, once: true });

  return (
    <div 
      ref={ref}
      className={`group glass-card overflow-hidden hover:-translate-y-5 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="aspect-[3.5/4] overflow-hidden relative">
        <img 
          src={chef.image} 
          alt={chef.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 grayscale-[30%] group-hover:grayscale-0"
        />
        <div className="absolute top-5 right-5 glass backdrop-blur-3xl px-3 py-1.5 rounded-2xl flex items-center gap-2 text-yellow-400 text-sm font-black shadow-2xl border border-white/10">
          <Star size={14} fill="currentColor" />
          {chef.rating}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#00202e] via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-700"></div>
      </div>
      <div className="p-10 relative">
        <h3 className="text-3xl font-black mb-2 transition-all duration-500 text-white group-hover:text-gradient-warm tracking-tighter">{chef.name}</h3>
        <p className="text-slate-400 text-sm mb-8 font-light tracking-wide uppercase">{chef.specialty}</p>
        <div className="flex items-center justify-between">
          <span className="text-slate-500 text-[10px] flex items-center gap-2 tracking-[0.2em] uppercase font-bold">
            <MapPin size={14} className="text-[#bc5090]" /> New York
          </span>
          <Link
            to="/marketplace"
            className="bg-white/5 hover:bg-[#bc5090] text-white text-[10px] font-black px-6 py-3 rounded-xl transition-all duration-500 hover:shadow-[0_10px_30px_rgba(188,80,144,0.4)] border border-white/10 uppercase tracking-widest"
          >
            Book
          </Link>
        </div>
      </div>
    </div>
  );
};

const Cards = () => {
  const [chefs, setChefs] = useState([]);

  useEffect(() => {
    api.get('/api/chefs?limit=4').then(res => {
      // The API now returns { success: true, data: [...], pagination: {...} }
      const fetchedChefs = res.data.success ? res.data.data : [];
      setChefs(fetchedChefs.map(c => ({
        ...c,
        rating: c.rating || 'New',
        image: c.image || 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=600',
        specialty: c.specialty || 'Private Chef'
      })));
    }).catch(err => console.error(err));
  }, []);

  return (
    <section id="chefs" className="py-40 px-4 bg-transparent relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-10">
          <div className="max-w-2xl text-left">
            <h2 className="text-5xl md:text-8xl font-black mb-8 leading-[0.9] tracking-tighter">
              <span className="text-gradient-light">Meet Our</span> <br/>
              <span className="text-gradient-warm">Culinary Stars</span>
            </h2>
            <p className="text-slate-400 text-xl font-light leading-relaxed max-w-xl">Every ChefKart professional is a vetted master of their craft, bringing world-class expertise to your kitchen.</p>
          </div>
          <Link to="/marketplace" className="text-[#bc5090] font-black hover:text-[#ffa600] transition-all group flex items-center gap-4 text-sm tracking-[0.3em] uppercase">
            View Gallery
            <div className="w-10 h-10 rounded-full border border-[#bc5090]/30 flex items-center justify-center group-hover:bg-[#bc5090] group-hover:text-white transition-all duration-500">
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </div>
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {chefs.map((chef, i) => (
            <Card key={i} chef={chef} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Cards;

