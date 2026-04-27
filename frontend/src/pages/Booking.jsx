import { useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Calendar, Users, Clock, Utensils, ChevronRight, ChevronLeft, CheckCircle2, Sparkles } from 'lucide-react';

const Booking = () => {
  const [step, setStep] = useState(1);
  const navigate = useNavigate();
  const location = useLocation();

  const chefId = location.state?.chefId || null;
  const amount = useMemo(() => 2800, []);

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  return (
    <div className="pt-32 pb-20 px-6 min-h-screen">
      <div className="max-w-4xl mx-auto">
        {/* Progress Bar */}
        <div className="flex items-center justify-between mb-16 relative">
          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-white/5 -translate-y-1/2 z-0"></div>
          <div 
            className="absolute top-1/2 left-0 h-0.5 bg-[#bc5090] -translate-y-1/2 z-0 transition-all duration-700"
            style={{ width: `${((step - 1) / 2) * 100}%` }}
          ></div>
          
          {[1, 2, 3].map((s) => (
            <div 
              key={s}
              className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-500 ${
                step >= s ? 'bg-[#bc5090] border-[#bc5090] text-white shadow-[0_0_20px_rgba(188,80,144,0.5)]' : 'bg-[#00202e] border-white/10 text-slate-500'
              }`}
            >
              {step > s ? <CheckCircle2 className="w-5 h-5" /> : <span className="font-bold">{s}</span>}
              <div className={`absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] font-black uppercase tracking-widest ${step >= s ? 'text-[#bc5090]' : 'text-slate-500'}`}>
                {s === 1 ? 'Details' : s === 2 ? 'Experience' : 'Confirm'}
              </div>
            </div>
          ))}
        </div>

        <div className="glass-card p-12 border-white/5 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-6 opacity-10">
            <Sparkles className="w-20 h-20 text-[#bc5090]" />
          </div>

          {step === 1 && (
            <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <div>
                <h2 className="text-3xl font-black text-white mb-2 tracking-tighter">Event Logistics</h2>
                <p className="text-slate-400 font-light">Tell us when and where your culinary journey begins.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-[#bc5090]">Preferred Date</label>
                  <div className="relative group">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-[#bc5090]" />
                    <input 
                      type="date" 
                      id="bookingDate"
                      className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-[#bc5090]/50 transition-all" 
                    />
                  </div>
                </div>
                <div className="space-y-4">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-[#bc5090]">Guest Count</label>
                  <div className="relative group">
                    <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-[#bc5090]" />
                    <select id="bookingGuests" className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-[#bc5090]/50 transition-all appearance-none">
                      <option value="2">2 Guests (Intimate)</option>
                      <option value="4">4-6 Guests (Gathering)</option>
                      <option value="8">8+ Guests (Gala)</option>
                    </select>
                  </div>
                </div>
              </div>

              <button onClick={nextStep} className="w-full btn-primary py-5 flex items-center justify-center gap-3 group">
                <span>Continue to Experience</span>
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-10 animate-in fade-in slide-in-from-right-4 duration-700">
              <div>
                <h2 className="text-3xl font-black text-white mb-2 tracking-tighter">Experience Selection</h2>
                <p className="text-slate-400 font-light">Customize the tone and flavor of your session.</p>
              </div>

              <div className="space-y-6">
                {[
                  { title: 'The Signature Tasting', desc: 'A 7-course deep dive into the chef\'s current inspirations.', price: '+₹400' },
                  { title: 'Intimate Session', desc: 'A focused 3-course meal with wine pairings.', price: 'Base Price' },
                  { title: 'Culinary Masterclass', desc: 'Watch, learn, and dine with the chef.', price: '+₹600' }
                ].map((tier, i) => (
                  <div key={i} className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#bc5090]/40 hover:bg-[#bc5090]/5 transition-all cursor-pointer group flex items-center justify-between">
                    <div className="flex items-center gap-6">
                      <div className="w-12 h-12 rounded-xl bg-[#bc5090]/10 flex items-center justify-center">
                        <Utensils className="w-5 h-5 text-[#bc5090]" />
                      </div>
                      <div>
                        <h4 className="text-white font-bold mb-1">{tier.title}</h4>
                        <p className="text-slate-500 text-xs font-light">{tier.desc}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-bold text-white">{tier.price}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-4">
                <button onClick={prevStep} className="flex-1 py-5 rounded-2xl border border-white/10 text-slate-400 font-bold hover:bg-white/5 flex items-center justify-center gap-2">
                  <ChevronLeft className="w-5 h-5" /> Back
                </button>
                <button onClick={nextStep} className="flex-[2] btn-primary py-5 flex items-center justify-center gap-3 group">
                  <span>Review & Payment</span>
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-10 text-center py-10 animate-in zoom-in-95 duration-700">
              <div className="w-24 h-24 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center mx-auto mb-8 shadow-[0_0_50px_rgba(16,185,129,0.2)]">
                <CheckCircle2 className="w-12 h-12 text-emerald-500" />
              </div>
              <div>
                <h2 className="text-4xl font-black text-white mb-4 tracking-tighter">Almost Reserved</h2>
                <p className="text-slate-400 font-light max-w-sm mx-auto">Please proceed to our secure payment gateway to finalize your engagement with Chef Julian Vane.</p>
              </div>
              <div className="max-w-xs mx-auto p-6 bg-white/5 rounded-2xl border border-white/10 flex justify-between items-center mb-10">
                <div className="text-left">
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-500 block">Total Investment</span>
                  <span className="text-2xl font-black text-white">₹{amount}</span>
                </div>
                <Clock className="w-8 h-8 text-[#bc5090] opacity-50" />
              </div>
              <button 
                onClick={() => {
                  const date = document.getElementById('bookingDate')?.value || new Date().toISOString().split('T')[0];
                  const guests = document.getElementById('bookingGuests')?.value || 4;
                  navigate('/payment', { state: { chefId, amount, date, guests, time: '19:00' } });
                }} 
                className="w-full btn-primary py-6 text-xl"
              >
                Secure Payment
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Booking;

