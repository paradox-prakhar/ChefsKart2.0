import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  User, 
  Calendar, 
  Settings, 
  LogOut, 
  ChevronRight, 
  TrendingUp, 
  Clock, 
  CreditCard,
  ChefHat,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Bell
} from 'lucide-react';
import { api } from '../api';
import { useSocket } from '../context/SocketContext';

const Dashboard = () => {
  const [user] = useState(() => {
    try {
      const userInfo = localStorage.getItem('userInfo');
      return userInfo ? JSON.parse(userInfo) : null;
    } catch {
      return null;
    }
  });
  const navigate = useNavigate();
  const socket = useSocket();
  
  const [bookings, setBookings] = useState([]);
  const [notification, setNotification] = useState(null);

  const userRole = (user?.role || 'user').toLowerCase();

  useEffect(() => {
    if (!user) navigate('/login');
  }, [user, navigate]);

  useEffect(() => {
    if (!user) return;
    fetchBookings();
  }, [user]);

  useEffect(() => {
    if (!socket || !user) return;

    // Join room for this user
    socket.emit('join', user.id || user._id);

    // Listen for new notifications
    socket.on('new_notification', (notif) => {
      setNotification(notif);
      // Auto-hide notification after 5s
      setTimeout(() => setNotification(null), 5000);
    });

    // Listen for booking updates
    socket.on('new_booking', (newBooking) => {
      fetchBookings(); // Refresh list when new booking arrives
    });

    socket.on('booking_status_update', (updatedBooking) => {
      fetchBookings(); // Refresh list when status changes
    });

    return () => {
      socket.off('new_notification');
      socket.off('new_booking');
      socket.off('booking_status_update');
    };
  }, [socket, user]);

  const fetchBookings = async () => {
    try {
      const res = await api.get('/api/bookings/me');
      setBookings(res.data?.data || []);
    } catch (err) {
      console.error('Failed to fetch bookings', err);
    }
  };

  const updateBookingStatus = async (bookingId, status) => {
    try {
      await api.put(`/api/bookings/${bookingId}/status`, { status });
      fetchBookings();
    } catch (err) {
      console.error('Failed to update status', err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('userInfo');
    navigate('/login');
  };

  if (!user) return null;

  const firstName = user?.name ? user.name.split(' ')[0] : 'Guest';

  // Calculate totals
  const totalInvestment = bookings.reduce((sum, b) => sum + (b.totalPrice || 0), 0);
  const upcomingCount = bookings.filter(b => ['pending', 'approved'].includes(b.status)).length;
  const pastCount = bookings.filter(b => ['completed', 'cancelled', 'rejected'].includes(b.status)).length;

  return (
    <div className="pt-32 pb-20 px-6 min-h-screen relative">
      {/* Toast Notification */}
      {notification && (
        <div className="fixed top-24 right-6 z-50 animate-in slide-in-from-right-8 fade-in duration-500">
          <div className="glass-card px-6 py-4 border-l-4 border-l-[#bc5090] flex items-center gap-4 shadow-2xl">
            <Bell className="w-5 h-5 text-[#bc5090]" />
            <div>
              <h4 className="text-white font-bold text-sm">{notification.title}</h4>
              <p className="text-slate-400 text-xs">{notification.message}</p>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
          <div>
            <h1 className="text-4xl md:text-5xl font-black text-white mb-2 tracking-tighter">
              <span className="text-gradient-light">Welcome,</span> <span className="text-gradient-warm">{firstName}</span>
            </h1>
            <p className="text-slate-400 font-light">Your private culinary concierge and management suite.</p>
          </div>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-white/10 transition-all text-sm font-bold uppercase tracking-widest"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Content Area */}
          <div className="lg:col-span-8 space-y-8">
            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { label: 'Upcoming Bookings', value: upcomingCount < 10 ? `0${upcomingCount}` : upcomingCount, icon: Calendar, color: 'text-emerald-400' },
                { label: 'Past Experiences', value: pastCount < 10 ? `0${pastCount}` : pastCount, icon: Clock, color: 'text-amber-400' },
                { label: userRole === 'chef' ? 'Total Earnings' : 'Total Investment', value: `₹${totalInvestment.toLocaleString()}`, icon: CreditCard, color: 'text-[#bc5090]' }
              ].map((stat, i) => (
                <div key={i} className="glass-card p-8 border-white/5">
                  <div className={`p-3 rounded-xl bg-white/5 inline-block mb-6`}>
                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                  <div className="text-3xl font-black text-white mb-1">{stat.value}</div>
                  <div className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Recent Activity */}
            <div className="glass-card border-white/5 overflow-hidden">
              <div className="p-8 border-b border-white/5 flex items-center justify-between">
                <h3 className="text-xl font-bold text-white tracking-tight">Recent Engagement</h3>
              </div>
              <div className="divide-y divide-white/5">
                {bookings.length === 0 ? (
                  <div className="p-8 text-center text-slate-500">No engagements found.</div>
                ) : (
                  bookings.map((booking) => {
                    const otherParty = userRole === 'chef' ? booking.user : booking.chef;
                    const dateObj = new Date(booking.date);
                    const formattedDate = dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
                    
                    let statusColor = 'text-slate-500';
                    if (booking.status === 'approved') statusColor = 'text-emerald-400';
                    if (booking.status === 'pending') statusColor = 'text-amber-400';
                    if (booking.status === 'rejected') statusColor = 'text-rose-400';

                    return (
                      <div key={booking._id} className="p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 group hover:bg-white/5 transition-all">
                        <div className="flex items-center gap-6">
                          <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white font-black text-xl overflow-hidden">
                            {otherParty?.image ? (
                              <img src={otherParty.image} alt={otherParty.name} className="w-full h-full object-cover" />
                            ) : (
                              otherParty?.name?.[0] || '?'
                            )}
                          </div>
                          <div>
                            <h4 className="text-white font-bold mb-1 group-hover:text-gradient-warm transition-all">{otherParty?.name || 'Unknown'}</h4>
                            <p className="text-slate-500 text-sm">{formattedDate} • {booking.time}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-6 text-right md:text-right">
                          <div>
                            <div className="text-white font-black mb-1">₹{booking.totalPrice?.toLocaleString()}</div>
                            <span className={`text-[10px] font-black uppercase tracking-widest ${statusColor}`}>
                              {booking.status}
                            </span>
                          </div>
                          
                          {/* Chef Actions */}
                          {userRole === 'chef' && booking.status === 'pending' && (
                            <div className="flex gap-2">
                              <button 
                                onClick={() => updateBookingStatus(booking._id, 'approved')}
                                className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 transition-all border border-emerald-500/20"
                                title="Approve"
                              >
                                <CheckCircle2 className="w-5 h-5" />
                              </button>
                              <button 
                                onClick={() => updateBookingStatus(booking._id, 'rejected')}
                                className="p-2 rounded-lg bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 transition-all border border-rose-500/20"
                                title="Decline"
                              >
                                <XCircle className="w-5 h-5" />
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>

          {/* Sidebar Area */}
          <div className="lg:col-span-4 space-y-8">
            {/* User Profile Summary */}
            <div className="glass-card p-10 border-white/5 text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1.5 bg-[#bc5090]"></div>
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#bc5090] to-[#8a508f] p-1 mx-auto mb-6 shadow-2xl">
                <div className="w-full h-full bg-[#00202e] rounded-full flex items-center justify-center text-3xl font-black text-white overflow-hidden">
                   {user?.image ? (
                     <img src={user.image} alt={user.name} className="w-full h-full object-cover" />
                   ) : (
                     user?.name?.[0]
                   )}
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-1 tracking-tight">{user.name}</h3>
              <p className="text-slate-500 text-sm mb-8">{user.email}</p>
              
              <div className="inline-block px-4 py-1.5 rounded-xl bg-[#bc5090]/10 border border-[#bc5090]/20 text-[#bc5090] text-[10px] font-black tracking-[0.2em] uppercase mb-8">
                {userRole === 'chef' ? 'Master Chef' : 'Reserve Member'}
              </div>

              <div className="space-y-4 pt-8 border-t border-white/5">
                {[
                  { label: 'Profile Settings', icon: User, path: '/profile/settings' },
                  { label: 'Payment Methods', icon: CreditCard, path: '/dashboard' },
                  { label: 'Concierge Support', icon: Settings, path: '/dashboard' }
                ].map((link, i) => (
                  <button key={i} onClick={() => navigate(link.path)} className="flex items-center justify-between w-full p-4 rounded-xl hover:bg-white/5 transition-all group">
                    <div className="flex items-center gap-4 text-slate-400 group-hover:text-white">
                      <link.icon className="w-4 h-4" />
                      <span className="text-sm font-medium">{link.label}</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-[#bc5090]" />
                  </button>
                ))}
              </div>
            </div>

            {/* Role-specific CTA */}
            {userRole === 'user' ? (
              <div className="glass-card p-8 bg-gradient-to-br from-[#bc5090]/20 to-transparent border-white/10 group cursor-pointer" onClick={() => navigate('/marketplace')}>
                <ChefHat className="w-8 h-8 text-[#bc5090] mb-6 group-hover:scale-110 transition-transform" />
                <h4 className="text-xl font-bold text-white mb-2">Book a New Session</h4>
                <p className="text-slate-400 text-sm mb-6 font-light leading-relaxed">Discover elite culinary talent for your next private event.</p>
                <div className="flex items-center gap-2 text-[#bc5090] text-[10px] font-black uppercase tracking-widest">
                  Explore Roster <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            ) : (
              <div className="glass-card p-8 bg-gradient-to-br from-[#ffa600]/20 to-transparent border-white/10 group">
                <TrendingUp className="w-8 h-8 text-[#ffa600] mb-6 group-hover:scale-110 transition-transform" />
                <h4 className="text-xl font-bold text-white mb-2">Chef Insights</h4>
                <p className="text-slate-400 text-sm mb-6 font-light leading-relaxed">View your growth metrics and session performance.</p>
                <div className="flex items-center gap-2 text-[#ffa600] text-[10px] font-black uppercase tracking-widest">
                  View Analytics <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

