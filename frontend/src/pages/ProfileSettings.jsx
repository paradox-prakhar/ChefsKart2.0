import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Mail, Lock, Camera, ArrowLeft, Save, Loader2, Sparkles, ChefHat } from 'lucide-react';
import { api } from '../api';

const ProfileSettings = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    bio: '',
    specialty: '',
    experience: ''
  });

  useEffect(() => {
    try {
      const userInfo = localStorage.getItem('userInfo');
      if (userInfo) {
        const parsed = JSON.parse(userInfo);
        setUser(parsed);
        setFormData({
          name: parsed.name || '',
          email: parsed.email || '',
          bio: parsed.bio || '',
          specialty: parsed.specialty || '',
          experience: parsed.experience || ''
        });
      } else {
        navigate('/login');
      }
    } catch {
      navigate('/login');
    }
  }, [navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMsg('');
    setErrorMsg('');
    
    try {
      // In a real app, this would be a PUT request to /api/auth/profile
      // We will simulate it updating localStorage for now, since we only have chef update
      const updatedUser = { ...user, ...formData };
      localStorage.setItem('userInfo', JSON.stringify(updatedUser));
      setUser(updatedUser);
      
      setSuccessMsg('Profile updated successfully.');
      setTimeout(() => setSuccessMsg(''), 3000);
    } catch (err) {
      setErrorMsg('Failed to update profile.');
    } finally {
      setLoading(false);
    }
  };

  if (!user) return null;

  const userRole = (user.role || 'user').toLowerCase();

  return (
    <div className="pt-32 pb-20 px-6 min-h-screen relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 -left-20 w-96 h-96 bg-[#bc5090]/10 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="max-w-3xl mx-auto relative z-10">
        <button 
          onClick={() => navigate('/dashboard')}
          className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-8 group font-bold tracking-widest uppercase text-xs"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Dashboard
        </button>

        <div className="glass-card p-10 md:p-14 border-white/5 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-[#bc5090] to-[#ffa600]"></div>
          
          <div className="flex flex-col md:flex-row items-start gap-12">
            {/* Left Column - Avatar */}
            <div className="flex flex-col items-center shrink-0 w-full md:w-auto">
              <div className="relative group cursor-pointer mb-6">
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[#bc5090] to-[#8a508f] p-1 shadow-2xl">
                  <div className="w-full h-full bg-[#00202e] rounded-full flex items-center justify-center text-4xl font-black text-white overflow-hidden relative">
                    {user?.image ? (
                      <img src={user.image} alt={user.name} className="w-full h-full object-cover" />
                    ) : (
                      <span className="font-serif">{formData.name?.[0]?.toLowerCase() || 'e'}</span>
                    )}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center transition-opacity">
                      <Camera className="w-6 h-6 text-white mb-1" />
                      <span className="text-[9px] font-black uppercase tracking-widest text-white">Change</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="inline-block px-4 py-1.5 rounded-xl bg-[#bc5090]/10 border border-[#bc5090]/20 text-[#bc5090] text-[10px] font-black tracking-[0.2em] uppercase text-center">
                {userRole === 'chef' ? 'Master Chef' : 'Reserve Member'}
              </div>
            </div>

            {/* Right Column - Form */}
            <div className="flex-1 w-full">
              <div className="mb-10">
                <h2 className="text-3xl font-black text-white mb-2 tracking-tighter">Profile Settings</h2>
                <p className="text-slate-400 font-light text-sm">Update your personal information and culinary preferences.</p>
              </div>

              {successMsg && (
                <div className="mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs flex items-center gap-3">
                  <Sparkles className="w-4 h-4" /> {successMsg}
                </div>
              )}

              {errorMsg && (
                <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs">
                  {errorMsg}
                </div>
              )}

              <form onSubmit={handleSave} className="space-y-6">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-[#bc5090] ml-1">Full Name</label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none transition-colors group-focus-within:text-[#bc5090]">
                      <User className="h-4 w-4 text-slate-500" />
                    </div>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="block w-full pl-12 pr-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-[#bc5090]/50 transition-all font-serif"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-[#bc5090] ml-1">Email Address</label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none transition-colors group-focus-within:text-[#bc5090]">
                      <Mail className="h-4 w-4 text-slate-500" />
                    </div>
                    <input
                      type="email"
                      name="email"
                      disabled
                      value={formData.email}
                      className="block w-full pl-12 pr-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-slate-400 focus:outline-none cursor-not-allowed opacity-70"
                    />
                  </div>
                  <p className="text-[10px] text-slate-500 ml-1">Email address cannot be changed.</p>
                </div>

                {userRole === 'chef' && (
                  <>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-[#bc5090] ml-1">Specialty</label>
                      <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none transition-colors group-focus-within:text-[#bc5090]">
                          <ChefHat className="h-4 w-4 text-slate-500" />
                        </div>
                        <input
                          type="text"
                          name="specialty"
                          value={formData.specialty}
                          onChange={handleChange}
                          className="block w-full pl-12 pr-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-[#bc5090]/50 transition-all"
                        />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-[#bc5090] ml-1">Short Bio</label>
                      <textarea
                        name="bio"
                        rows={3}
                        value={formData.bio}
                        onChange={handleChange}
                        className="block w-full px-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-[#bc5090]/50 transition-all resize-none"
                      />
                    </div>
                  </>
                )}

                <div className="pt-6">
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary py-4 px-8 flex items-center justify-center gap-3 w-full md:w-auto ml-auto"
                  >
                    {loading ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <>
                        <Save className="w-4 h-4" />
                        <span>Save Changes</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileSettings;
