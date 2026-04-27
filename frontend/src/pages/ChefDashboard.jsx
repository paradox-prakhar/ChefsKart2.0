import { useState, useEffect } from 'react';
import { 
  Calendar, Clock, CheckCircle, XCircle, 
  DollarSign, Users, Bell, TrendingUp,
  ChevronRight, MoreVertical, Search, Filter
} from 'lucide-react';
import { api } from '../api';
import { useSocket } from '../context/SocketContext';

const ChefDashboard = () => {
  const [bookings, setBookings] = useState([]);
  const [stats, setStats] = useState({
    totalEarnings: 0,
    activeBookings: 0,
    completionRate: 98,
    upcomingEvents: 0
  });
  const [loading, setLoading] = useState(true);
  const socket = useSocket();

  useEffect(() => {
    fetchDashboardData();

    if (socket) {
      socket.on('booking_requested', (data) => {
        // Play notification sound or show toast
        fetchDashboardData();
      });
    }

    return () => {
      if (socket) socket.off('booking_requested');
    };
  }, [socket]);

  const fetchDashboardData = async () => {
    try {
      const [bookingsRes, statsRes] = await Promise.all([
        api.get('/api/bookings'),
        api.get('/api/chef/stats') // I'll need to create this endpoint
      ]);
      setBookings(bookingsRes.data);
      setStats(statsRes.data);
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (bookingId, status) => {
    try {
      await api.put(`/api/bookings/${bookingId}/status`, { status });
      fetchDashboardData();
    } catch (err) {
      alert('Failed to update booking status');
    }
  };

  return (
    <div className="pt-32 pb-20 px-6 min-h-screen bg-[#00202e]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
          <div>
            <h1 className="text-4xl font-black text-white tracking-tighter mb-2">Chef Dashboard</h1>
            <p className="text-slate-400 font-light">Manage your culinary engagements and live schedule.</p>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-3 rounded-xl bg-white/5 border border-white/10 text-slate-400 hover:text-white transition-all relative">
              <Bell size={20} />
              <div className="absolute top-2 right-2 w-2 h-2 bg-[#bc5090] rounded-full"></div>
            </button>
            <div className="h-10 w-[1px] bg-white/10 mx-2"></div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#bc5090] to-[#ff6361]"></div>
              <div className="hidden sm:block text-left">
                <p className="text-white font-bold text-sm leading-tight">Chef Alexander</p>
                <p className="text-emerald-500 text-[10px] font-black uppercase tracking-widest">Live Now</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            { label: 'Net Earnings', value: `₹${stats.totalEarnings.toLocaleString()}`, icon: DollarSign, color: 'text-emerald-500', trend: '+12.5%' },
            { label: 'Active Sessions', value: stats.activeBookings, icon: Clock, color: 'text-[#bc5090]', trend: '+2 this week' },
            { label: 'Completion', value: `${stats.completionRate}%`, icon: CheckCircle, color: 'text-blue-500', trend: 'Optimal' },
            { label: 'Upcoming', value: stats.upcomingEvents, icon: Calendar, color: 'text-[#ffa600]', trend: 'Next: Friday' },
          ].map((stat, i) => (
            <div key={i} className="glass-card p-6 border-white/5 hover:border-[#bc5090]/30 transition-all group">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-xl bg-white/5 ${stat.color}`}>
                  <stat.icon size={20} />
                </div>
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{stat.trend}</span>
              </div>
              <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-1">{stat.label}</p>
              <p className="text-3xl font-black text-white">{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Recent Bookings */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-white tracking-tight">Booking Requests</h3>
              <div className="flex gap-2">
                <button className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-[10px] font-bold text-white uppercase tracking-widest">All</button>
                <button className="px-3 py-1.5 rounded-lg bg-[#bc5090]/20 border border-[#bc5090]/40 text-[10px] font-bold text-[#bc5090] uppercase tracking-widest">Pending</button>
              </div>
            </div>

            <div className="space-y-4">
              {bookings.length > 0 ? bookings.map((booking) => (
                <div key={booking._id} className="glass-card p-6 border-white/5 hover:bg-white/5 transition-all flex flex-col md:flex-row md:items-center justify-between gap-6 group">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-slate-800 overflow-hidden shrink-0 border border-white/10">
                      <img src={`https://api.dicebear.com/7.x/initials/svg?seed=${booking.user.name}`} alt="User" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="text-white font-bold">{booking.user.name}</h4>
                        <span className={`px-2 py-0.5 rounded-full text-[8px] font-black uppercase tracking-widest ${
                          booking.status === 'requested' ? 'bg-amber-500/10 text-amber-500' : 
                          booking.status === 'accepted' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'
                        }`}>
                          {booking.status}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-slate-500 text-xs font-light">
                        <span className="flex items-center gap-1"><Calendar size={12} /> {new Date(booking.date).toLocaleDateString()}</span>
                        <span className="flex items-center gap-1"><Clock size={12} /> {booking.timeSlot.start}</span>
                        <span className="flex items-center gap-1"><Users size={12} /> {booking.guestCount} Guests</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    {booking.status === 'requested' && (
                      <>
                        <button 
                          onClick={() => handleStatusChange(booking._id, 'accepted')}
                          className="px-6 py-2.5 rounded-xl bg-emerald-500 text-black font-black text-[10px] uppercase tracking-widest hover:scale-105 transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)]"
                        >
                          Approve
                        </button>
                        <button 
                          onClick={() => handleStatusChange(booking._id, 'rejected')}
                          className="px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-400 font-black text-[10px] uppercase tracking-widest hover:text-white transition-all"
                        >
                          Deny
                        </button>
                      </>
                    )}
                    <button className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-500 hover:text-white transition-all">
                      <MoreVertical size={16} />
                    </button>
                  </div>
                </div>
              )) : (
                <div className="text-center py-20 bg-white/5 rounded-3xl border border-white/5 border-dashed">
                  <p className="text-slate-500 italic">No booking requests found.</p>
                </div>
              )}
            </div>
          </div>

          {/* Side Info */}
          <div className="space-y-12">
            <div>
              <h3 className="text-xl font-bold text-white tracking-tight mb-6">Real-time Traffic</h3>
              <div className="p-8 rounded-3xl bg-gradient-to-br from-[#bc5090]/20 to-transparent border border-[#bc5090]/20">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 rounded-2xl bg-[#bc5090]/20 text-[#bc5090]">
                    <TrendingUp size={24} />
                  </div>
                  <div>
                    <p className="text-white font-bold">Profile Views</p>
                    <p className="text-slate-500 text-xs">+24% vs last month</p>
                  </div>
                </div>
                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden mb-2">
                  <div className="h-full bg-[#bc5090] w-3/4 shadow-[0_0_10px_#bc5090]"></div>
                </div>
                <p className="text-slate-500 text-[10px] uppercase tracking-widest font-black">750 Views • 12 Inquiries</p>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-white tracking-tight mb-6">Culinary Status</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/10">
                  <span className="text-slate-400 text-sm font-medium">Auto-Accept Bookings</span>
                  <div className="w-10 h-5 bg-white/10 rounded-full relative cursor-pointer">
                    <div className="absolute top-1 left-1 w-3 h-3 bg-slate-500 rounded-full"></div>
                  </div>
                </div>
                <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/10">
                  <span className="text-slate-400 text-sm font-medium">Holiday Mode</span>
                  <div className="w-10 h-5 bg-white/10 rounded-full relative cursor-pointer">
                    <div className="absolute top-1 left-1 w-3 h-3 bg-slate-500 rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChefDashboard;
