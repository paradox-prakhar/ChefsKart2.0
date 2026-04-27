import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  User, CheckCircle2, MapPin, 
  Briefcase, Star, FileText, 
  DollarSign, Users, Calendar, 
  Image as ImageIcon, Award, ChevronRight, ChevronLeft,
  Camera, ShieldCheck, CheckCircle, Upload
} from 'lucide-react';
import { api } from '../api';

const ChefOnboarding = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    location: '',
    address: '',
    experience: '',
    cuisines: [],
    languages: [],
    bio: '',
    pricing: { type: 'per_meal', amount: '' },
    servicesOffered: [], // daily_cooking, one_time, catering
    travelAvailability: { canTravel: false, rangeKm: 20 },
    maxCapacity: '',
    availability: {
      weeklySchedule: [
        { day: 'Monday', slots: [] },
        { day: 'Tuesday', slots: [] },
        { day: 'Wednesday', slots: [] },
        { day: 'Thursday', slots: [] },
        { day: 'Friday', slots: [] },
        { day: 'Saturday', slots: [] },
        { day: 'Sunday', slots: [] },
      ],
      blockedDates: []
    },
    portfolio: [],
    image: ''
  });

  const nextStep = () => setStep(prev => Math.min(prev + 1, 6));
  const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: { ...prev[parent], [child]: type === 'checkbox' ? checked : value }
      }));
    } else {
      setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    }
  };

  const toggleArrayItem = (field, item) => {
    setFormData(prev => {
      const array = prev[field];
      if (array.includes(item)) {
        return { ...prev, [field]: array.filter(i => i !== item) };
      }
      return { ...prev, [field]: [...array, item] };
    });
  };

  const handleAvailabilitySlot = (dayIndex, start, end) => {
    setFormData(prev => {
      const newSchedule = [...prev.availability.weeklySchedule];
      const existingSlotIndex = newSchedule[dayIndex].slots.findIndex(s => s.start === start);
      
      if (existingSlotIndex >= 0) {
        newSchedule[dayIndex].slots.splice(existingSlotIndex, 1);
      } else {
        newSchedule[dayIndex].slots.push({ start, end, isBooked: false });
      }
      return { ...prev, availability: { ...prev.availability, weeklySchedule: newSchedule } };
    });
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      setError('');
      
      // Use the auth register endpoint to create the user with role chef
      const { data } = await api.post('/api/auth/register', { ...formData, role: 'chef' });
      
      localStorage.setItem('userInfo', JSON.stringify(data));
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to complete onboarding');
    } finally {
      setLoading(false);
    }
  };

  const commonCuisines = ['Indian', 'Chinese', 'Italian', 'Japanese', 'Mexican', 'French', 'Mediterranean', 'Vegan'];
  const services = [
    { id: 'daily_cooking', label: 'Daily Cooking' },
    { id: 'one_time', label: 'One-time Booking' },
    { id: 'catering', label: 'Event Catering' }
  ];
  const commonLanguages = ['English', 'Spanish', 'French', 'Italian', 'Hindi', 'Mandarin'];
  const timeSlots = [
    { start: '08:00', end: '11:00', label: 'Morning' },
    { start: '12:00', end: '15:00', label: 'Afternoon' },
    { start: '18:00', end: '22:00', label: 'Evening' },
  ];

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 relative">
      <div className="max-w-4xl mx-auto">
        
        {/* Header & Progress */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tighter">
            Chef <span className="text-gradient-warm">Partner Program</span>
          </h1>
          <p className="text-slate-400 font-light mb-8">Join the elite roster of private culinary professionals.</p>
          
          {/* Progress Bar */}
          <div className="flex items-center justify-between relative">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-white/5 rounded-full z-0"></div>
            <div 
              className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-[#bc5090] rounded-full z-0 transition-all duration-500"
              style={{ width: `${((step - 1) / 5) * 100}%` }}
            ></div>
            
            {[1, 2, 3, 4, 5, 6].map((num) => (
              <div 
                key={num}
                className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-500
                  ${step >= num ? 'bg-[#bc5090] text-white shadow-[0_0_20px_rgba(188,80,144,0.5)]' : 'bg-[#00202e] border-2 border-white/10 text-slate-500'}`}
              >
                {step > num ? <CheckCircle2 className="w-5 h-5" /> : num}
              </div>
            ))}
          </div>
        </div>

        {/* Form Content */}
        <div className="glass-card p-8 md:p-12 border border-white/10 relative overflow-hidden">
          
          {/* Step 1: Basic Info */}
          {step === 1 && (
            <div className="animate-in fade-in slide-in-from-right-8 duration-500">
              <div className="flex items-center gap-3 mb-8 text-[#bc5090]">
                <User className="w-6 h-6" />
                <h2 className="text-2xl font-bold text-white">Basic Information</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Full Name</label>
                  <input type="text" name="name" value={formData.name} onChange={handleInputChange} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#bc5090] transition-colors" placeholder="Chef Marco Pierre" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Email Address</label>
                  <input type="email" name="email" value={formData.email} onChange={handleInputChange} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#bc5090] transition-colors" placeholder="chef@example.com" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Password</label>
                  <input type="password" name="password" value={formData.password} onChange={handleInputChange} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#bc5090] transition-colors" placeholder="••••••••" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Base Location</label>
                  <input type="text" name="location" value={formData.location} onChange={handleInputChange} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#bc5090] transition-colors" placeholder="City, Country" />
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Professional Details */}
          {step === 2 && (
            <div className="animate-in fade-in slide-in-from-right-8 duration-500">
              <div className="flex items-center gap-3 mb-8 text-[#ffa600]">
                <Briefcase className="w-6 h-6" />
                <h2 className="text-2xl font-bold text-white">Professional Details</h2>
              </div>
              
              <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Years of Experience</label>
                    <input type="number" name="experience" value={formData.experience} onChange={handleInputChange} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#ffa600] transition-colors" placeholder="e.g. 10" />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Cuisine Specializations</label>
                  <div className="flex flex-wrap gap-3">
                    {commonCuisines.map(cuisine => (
                      <button 
                        key={cuisine}
                        onClick={() => toggleArrayItem('cuisines', cuisine)}
                        className={`px-4 py-2 rounded-xl border text-sm font-medium transition-all ${formData.cuisines.includes(cuisine) ? 'bg-[#ffa600]/20 border-[#ffa600] text-[#ffa600]' : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10'}`}
                      >
                        {cuisine}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Languages Spoken</label>
                  <div className="flex flex-wrap gap-3">
                    {commonLanguages.map(lang => (
                      <button 
                        key={lang}
                        onClick={() => toggleArrayItem('languages', lang)}
                        className={`px-4 py-2 rounded-xl border text-sm font-medium transition-all ${formData.languages.includes(lang) ? 'bg-[#ffa600]/20 border-[#ffa600] text-[#ffa600]' : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10'}`}
                      >
                        {lang}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Professional Bio</label>
                  <textarea name="bio" value={formData.bio} onChange={handleInputChange} rows="4" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#ffa600] transition-colors" placeholder="Share your culinary journey and philosophy..."></textarea>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Service Details */}
          {step === 3 && (
            <div className="animate-in fade-in slide-in-from-right-8 duration-500">
              <div className="flex items-center gap-3 mb-8 text-[#003f5c]">
                <DollarSign className="w-6 h-6" />
                <h2 className="text-2xl font-bold text-white">Service & Pricing</h2>
              </div>
              
              <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Pricing Model</label>
                    <select 
                      name="pricingType"
                      value={formData.pricing.type} 
                      onChange={(e) => setFormData(prev => ({...prev, pricing: {...prev.pricing, type: e.target.value}}))}
                      className="w-full bg-[#00202e] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#bc5090] transition-colors appearance-none"
                    >
                      <option value="per_meal">Per Meal</option>
                      <option value="per_day">Per Day</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Base Amount (₹)</label>
                    <input 
                      type="number" 
                      value={formData.pricing.amount} 
                      onChange={(e) => setFormData(prev => ({...prev, pricing: {...prev.pricing, amount: e.target.value}}))}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#bc5090] transition-colors" 
                      placeholder="e.g. 5000" 
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Services Offered</label>
                  <div className="flex flex-wrap gap-3">
                    {services.map(service => (
                      <button 
                        key={service.id}
                        onClick={() => toggleArrayItem('servicesOffered', service.id)}
                        className={`px-4 py-2 rounded-xl border text-sm font-medium transition-all ${formData.servicesOffered.includes(service.id) ? 'bg-[#003f5c]/40 border-[#003f5c] text-white' : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10'}`}
                      >
                        {service.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-white font-bold text-sm">Travel Availability</h4>
                      <p className="text-slate-500 text-[10px] uppercase tracking-widest mt-1">Can you travel to client locations?</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        name="travelAvailability.canTravel" 
                        checked={formData.travelAvailability.canTravel}
                        onChange={handleInputChange}
                        className="sr-only peer" 
                      />
                      <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#bc5090]"></div>
                    </label>
                  </div>

                  {formData.travelAvailability.canTravel && (
                    <div className="space-y-2 animate-in fade-in duration-300">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Maximum Distance (KM)</label>
                      <input 
                        type="number" 
                        name="travelAvailability.rangeKm"
                        value={formData.travelAvailability.rangeKm} 
                        onChange={handleInputChange}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#bc5090] transition-colors" 
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Availability */}
          {step === 4 && (
            <div className="animate-in fade-in slide-in-from-right-8 duration-500">
              <div className="flex items-center gap-3 mb-8 text-[#003f5c]">
                <Calendar className="w-6 h-6" />
                <h2 className="text-2xl font-bold text-white">Weekly Schedule</h2>
              </div>
              
              <div className="space-y-6">
                {formData.availability.weeklySchedule.map((day, dIdx) => (
                  <div key={day.day} className="p-4 rounded-xl bg-white/5 border border-white/5">
                    <h3 className="text-white font-bold text-sm mb-4">{day.day}</h3>
                    <div className="flex flex-wrap gap-2">
                      {timeSlots.map((slot, sIdx) => {
                        const isSelected = day.slots.some(s => s.start === slot.start);
                        return (
                          <button
                            key={sIdx}
                            onClick={() => handleAvailabilitySlot(dIdx, slot.start, slot.end)}
                            className={`px-3 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all border ${isSelected ? 'bg-[#bc5090] border-[#bc5090] text-white' : 'bg-white/5 border-white/10 text-slate-500 hover:bg-white/10'}`}
                          >
                            {slot.label} ({slot.start}-{slot.end})
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step 5: Documents & Verification */}
          {step === 5 && (
            <div className="animate-in fade-in slide-in-from-right-8 duration-500">
              <div className="flex items-center gap-3 mb-8 text-[#003f5c]">
                <FileText className="w-6 h-6" />
                <h2 className="text-2xl font-bold text-white">Verification</h2>
              </div>
              
              <div className="space-y-8">
                <div className="p-12 border-2 border-dashed border-white/10 rounded-3xl flex flex-col items-center justify-center gap-4 hover:border-[#bc5090]/50 transition-colors cursor-pointer group">
                  <div className="w-16 h-16 bg-[#bc5090]/10 rounded-2xl flex items-center justify-center text-[#bc5090] group-hover:scale-110 transition-transform">
                    <Camera size={32} />
                  </div>
                  <div className="text-center">
                    <p className="text-white font-bold">Upload Identity Proof</p>
                    <p className="text-slate-500 text-[10px] uppercase tracking-widest mt-1">Aadhar, PAN or Passport (PDF/JPG)</p>
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-[#bc5090]/5 border border-[#bc5090]/20">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#bc5090] flex items-center justify-center text-white shrink-0">
                      <ShieldCheck size={20} />
                    </div>
                    <div>
                      <h4 className="text-white font-bold text-sm">ChefKart Verified Badge</h4>
                      <p className="text-slate-400 text-xs mt-1 leading-relaxed">Our team will manually verify your documents and experience. Once approved, you'll receive a "Verified Chef" badge which increases booking visibility by 3x.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 6: Review */}
          {step === 6 && (
            <div className="animate-in fade-in slide-in-from-right-8 duration-500">
              <div className="flex items-center gap-3 mb-8 text-[#003f5c]">
                <CheckCircle className="w-6 h-6" />
                <h2 className="text-2xl font-bold text-white">Final Review</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Full Name</label>
                    <p className="text-white font-bold">{formData.name || 'Not provided'}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Base Price</label>
                    <p className="text-white font-bold">₹{formData.pricing.amount} / {formData.pricing.type.replace('_', ' ')}</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Cuisines</label>
                    <p className="text-white font-bold">{formData.cuisines.join(', ') || 'None selected'}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Services</label>
                    <p className="text-white font-bold">{formData.servicesOffered.map(s => s.replace('_', ' ')).join(', ') || 'None'}</p>
                  </div>
                </div>
              </div>

              <div className="mt-12 p-6 rounded-2xl bg-white/5 border border-white/10 text-center">
                <p className="text-slate-400 text-sm italic">By submitting, you agree to ChefKart's terms of service and code of conduct for professional chefs.</p>
                <button 
                  onClick={handleSubmit}
                  disabled={loading}
                  className="mt-8 px-10 py-4 rounded-xl bg-white text-black font-black uppercase tracking-widest text-sm hover:scale-105 transition-all shadow-[0_0_30px_rgba(255,255,255,0.2)] disabled:opacity-50 w-full"
                >
                  {loading ? 'Submitting...' : 'Complete Onboarding'}
                </button>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          {step < 6 && (
            <div className="flex items-center justify-between mt-12 pt-8 border-t border-white/5">
              <button 
                onClick={prevStep}
                disabled={step === 1}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl border border-white/10 transition-all font-bold text-sm tracking-widest uppercase ${
                  step === 1 ? 'opacity-0 cursor-default' : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <ChevronLeft className="w-4 h-4" /> Back
              </button>
              
              <button 
                onClick={nextStep}
                className="flex items-center gap-2 px-8 py-3 rounded-xl bg-[#bc5090] text-white hover:bg-[#a0407a] transition-all font-black text-sm tracking-widest uppercase shadow-[0_0_20px_rgba(188,80,144,0.3)]"
              >
                Continue <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default ChefOnboarding;
