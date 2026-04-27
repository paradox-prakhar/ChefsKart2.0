import { useEffect, useMemo, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, Award, CheckCircle2, ChevronRight, Calendar, Sparkles } from 'lucide-react';
import { api } from '../api';
import { useSocket } from '../context/SocketContext';



const ChefProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [chefRemoteState, setChefRemoteState] = useState({ id: null, data: null });
  const chefRemote = chefRemoteState.id === id ? chefRemoteState.data : null;

  const socket = useSocket();

  useEffect(() => {
    let cancelled = false;

    if (!id) return;

    const fetchChef = () => {
      api
        .get(`/api/chefs/${id}`)
        .then((res) => {
          if (cancelled) return;
          setChefRemoteState({ id, data: res.data });
        })
        .catch(() => {
          if (cancelled) return;
          setChefRemoteState({ id, data: null });
        });
    };

    fetchChef();

    if (socket) {
      socket.on('chef_availability_updated', (data) => {
        if (data.chefId === id) {
          fetchChef();
        }
      });
    }

    return () => {
      cancelled = true;
      if (socket) socket.off('chef_availability_updated');
    };
  }, [id, socket]);

  const chef = useMemo(() => {
    if (!chefRemote) return null;
    return {
      name: chefRemote.name || 'Chef',
      specialty: chefRemote.specialty || 'Private Chef',
      experience: chefRemote.experience ? `${chefRemote.experience} Years` : '—',
      location: chefRemote.location || '—',
      bio: chefRemote.bio || 'Passionate about bringing the finest culinary experiences to your home.',
      image: chefRemote.image || 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=600',
      price: Number.isFinite(chefRemote.price) ? chefRemote.price : 0,
      rating: Number.isFinite(chefRemote.rating) ? chefRemote.rating : null,
      reviews: Number.isFinite(chefRemote.reviews) ? chefRemote.reviews : 0,
      awards: chefRemote.awards || [],
      signature_dishes: chefRemote.signature_dishes || [],
    };
  }, [chefRemote]);

  if (!chef) {
    return (
      <div className="pt-32 pb-20 px-6 min-h-screen flex items-center justify-center text-slate-400">
        Loading chef profile...
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Left Column: Visual & Core Info */}
          <div className="lg:col-span-5 space-y-10">
            <div className="glass-card overflow-hidden border-white/5 group">
              <div className="h-[500px] bg-slate-800 relative">
                <img
                  src={chef.image || '/stitch_assets/profile.png'}
                  alt={chef.name}
                  className="absolute inset-0 w-full h-full object-cover opacity-70"
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.src = '/stitch_assets/profile.png';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#00202e] via-transparent to-transparent z-10"></div>
                <div className="absolute inset-0 flex items-center justify-center text-slate-700 font-black text-[12rem] select-none group-hover:scale-105 transition-transform duration-1000">
                  {chef.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="absolute bottom-8 left-8 z-20">
                  <div className="inline-block px-4 py-1.5 rounded-xl bg-[#bc5090] text-white text-[10px] font-black tracking-[0.2em] uppercase mb-4 shadow-xl">
                    Master Artisan
                  </div>
                  <h1 className="text-5xl font-black text-white tracking-tighter leading-none mb-2">
                    {chef.name}
                  </h1>
                </div>
              </div>
              <div className="p-8 grid grid-cols-3 gap-4 border-t border-white/5 text-center">
                <div>
                  <div className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-1">Rating</div>
                  <div className="text-white font-bold flex items-center justify-center gap-1">
                    <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                    {chef.rating}
                  </div>
                </div>
                <div className="border-x border-white/5">
                  <div className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-1">Sessions</div>
                  <div className="text-white font-bold">{chef.reviews}</div>
                </div>
                <div>
                  <div className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-1">Experience</div>
                  <div className="text-white font-bold">{chef.experience}</div>
                </div>
              </div>
            </div>

            <div className="glass-card p-10 border-white/5">
              <h3 className="text-[10px] font-black tracking-[0.2em] text-[#bc5090] uppercase mb-6 flex items-center gap-2">
                <Award className="w-3 h-3" />
                Accolades & Merit
              </h3>
              <ul className="space-y-4">
                {chef.awards.map((award, i) => (
                  <li key={i} className="flex items-center gap-4 text-slate-300 group">
                    <CheckCircle2 className="w-4 h-4 text-[#bc5090]" />
                    <span className="text-sm font-light">{award}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Editorial & Booking */}
          <div className="lg:col-span-7 space-y-12">
            <div className="space-y-8">
              <div>
                <h2 className="text-[10px] font-black tracking-[0.3em] text-[#bc5090] uppercase mb-4">Philosophy</h2>
                <p className="text-3xl md:text-4xl font-light text-slate-200 leading-tight italic">
                  "{chef.bio}"
                </p>
              </div>

              <div className="w-24 h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>

              <div>
                <h2 className="text-[10px] font-black tracking-[0.3em] text-[#bc5090] uppercase mb-8">Signature Repertory</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {chef.signature_dishes.map((dish, i) => (
                    <div key={i} className="glass-card p-6 border-white/5 hover:bg-white/5 transition-all group cursor-default">
                      <h4 className="text-white font-bold mb-2 group-hover:text-gradient-warm transition-all">{dish}</h4>
                      <p className="text-slate-500 text-xs font-light">Chef's curated masterpiece selection.</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Real-time Availability Calendar */}
            <div className="glass-card p-10 border-white/5">
              <h2 className="text-[10px] font-black tracking-[0.3em] text-[#bc5090] uppercase mb-8 flex items-center gap-2">
                <Calendar className="w-3 h-3" />
                Live Availability Schedule
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {chefRemote?.availability?.weeklySchedule?.map((day) => (
                  <div key={day.day} className="p-4 rounded-xl bg-white/5 border border-white/5">
                    <h4 className="text-white font-bold text-[10px] uppercase tracking-widest mb-3">{day.day}</h4>
                    <div className="flex flex-wrap gap-2">
                      {day.slots.map((slot, sIdx) => (
                        <div 
                          key={sIdx}
                          className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-tighter border transition-all ${slot.isBooked ? 'bg-rose-500/10 border-rose-500/20 text-rose-500 cursor-not-allowed opacity-50' : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500'}`}
                        >
                          {slot.start} - {slot.end} {slot.isBooked && '(Busy)'}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Booking Float Card */}
            <div className="glass-card p-12 border-[#bc5090]/20 bg-gradient-to-br from-[#bc5090]/10 to-transparent relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-20">
                <Sparkles className="w-12 h-12 text-[#bc5090]" />
              </div>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 relative z-10">
                <div>
                  <span className="text-[10px] font-black tracking-[0.2em] text-slate-400 uppercase block mb-1">Engagement Investment</span>
                  <div className="text-5xl font-black text-white">
                    ₹{chef.price}<span className="text-lg text-slate-500 font-light ml-2">/ session</span>
                  </div>
                </div>
                <button 
                  onClick={() => navigate('/booking', { state: { chefId: id || chefRemote?._id } })}
                  className="btn-primary px-12 py-5 text-xl flex items-center justify-center gap-4 group"
                >
                  <Calendar className="w-6 h-6" />
                  <span>Secure Experience</span>
                  <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChefProfile;

