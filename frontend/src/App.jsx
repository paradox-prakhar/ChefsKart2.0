import { useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Cards from './components/Cards';
import Footer from './components/Footer';
import ScrollCanvas from './components/ScrollCanvas';
import { ChefHat } from 'lucide-react';
import useScrollAnimation from './hooks/useScrollAnimation';
import Login from './pages/Login';
import Register from './pages/Register';
import Marketplace from './pages/Marketplace';
import Dashboard from './pages/Dashboard';
import ChefProfile from './pages/ChefProfile';
import Booking from './pages/Booking';
import Payment from './pages/Payment';
import ChefOnboarding from './pages/ChefOnboarding';
import ChefDashboard from './pages/ChefDashboard';
import ProfileSettings from './pages/ProfileSettings';
import { SocketProvider } from './context/SocketContext';
import './index.css';

const Home = ({ fraction }) => (
  <>
    <Hero scrollFraction={fraction} />
    <Features />
    <Cards />
    


    {/* Combined Marketplace & Dashboard Section */}
    <section className="py-32 px-4 bg-transparent relative overflow-hidden">
      <div className="max-w-[1600px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Marketplace Card (Left) */}
        <div className="lg:col-span-4 p-12 flex flex-col items-start justify-center relative group h-full">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tighter leading-tight relative z-10">
            The <br/><span className="text-gradient-light">Marketplace</span>
          </h2>
          <p className="text-lg text-slate-400 font-light mb-10 relative z-10">
            Browse our curated selection of world-class culinary talent.
          </p>
          <div className="relative z-10 mt-auto">
            <Link to="/marketplace" className="btn-primary px-8 py-4 text-sm tracking-widest inline-flex items-center gap-3 group">
              Explore Chefs
              <span className="group-hover:translate-x-2 transition-transform duration-500">→</span>
            </Link>
          </div>
        </div>

        {/* Empty space in the middle for the Chef to be visible */}
        <div className="hidden lg:block lg:col-span-4 pointer-events-none"></div>

        {/* Dashboard Card (Right) */}
        <div className="lg:col-span-4 p-12 flex flex-col justify-between relative group h-full">
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tighter leading-tight text-right">
              Your <br/><span className="text-gradient-light">Concierge</span>
            </h2>
            <p className="text-lg text-slate-400 font-light mb-10 text-right">
              Manage your bookings and culinary preferences.
            </p>
          </div>
          
          <div className="flex flex-col items-end relative z-10 mt-auto gap-6">
            <div className="grid grid-cols-2 gap-3 opacity-50">
               {[1,2,3,4].map(i => (
                 <div key={i} className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                  <div className="w-4 h-0.5 bg-[#bc5090]/20 rounded-full"></div>
                 </div>
               ))}
            </div>
            <Link to="/dashboard" className="btn-primary px-8 py-4 text-sm tracking-widest inline-flex items-center justify-center">
              Go to Dashboard
            </Link>
          </div>
        </div>

      </div>
    </section>

    {/* CTA Section */}
    <section className="py-32 px-4 text-center bg-transparent">
      <div className="max-w-4xl mx-auto p-20 relative overflow-hidden group">
        <div className="relative z-10">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tighter">
            <span className="text-gradient-light">Ready to Experience</span> <span className="text-gradient-warm">ChefKart?</span>
          </h2>
          <p className="text-slate-200 mb-12 text-xl opacity-70 font-light">Join thousands of households enjoying personalized home dining.</p>
          <div className="flex flex-wrap justify-center gap-6">
            <Link to="/register" className="btn-primary text-xl px-16 py-5">
              Sign Up Now
            </Link>
            <Link to="/login" className="bg-white/5 hover:bg-white/10 text-white text-xl px-16 py-5 rounded-2xl border border-white/10 transition-all">
              Login
            </Link>
          </div>
        </div>
      </div>
    </section>
  </>
);

const AppContent = () => {
  const containerRef = useRef(null);
  const { fraction, excess } = useScrollAnimation(containerRef);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  return (
    <div ref={containerRef} className="min-h-screen bg-transparent text-slate-200 selection:bg-[#bc5090]/30 selection:text-[#ffd380] overflow-x-hidden relative">
      {/* Background Rendering Logic */}
      {isHomePage ? (
        /* Home Page Background Layers */
        <div className="fixed inset-0 z-0 pointer-events-none w-full h-full" style={{ transform: `translateY(${-excess}px)` }}>
          {/* Base Layer */}
          <div className="absolute inset-0 bg-brand"></div>
          
          {/* Animation Layer */}
          <ScrollCanvas scrollFraction={fraction} />

          {/* Overlays */}
          <div className="absolute inset-0 bg-[#00202e]/20 backdrop-blur-[1px] z-20"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(188,80,144,0.1),transparent_70%)] z-30"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,rgba(255,166,0,0.08),transparent_70%)] z-40"></div>
        </div>
      ) : (
        /* Sub-page Background */
        <div className="fixed inset-0 z-0 bg-[#00202e] pointer-events-none">
          <div className="absolute inset-0 bg-brand opacity-60"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(188,80,144,0.1),transparent_70%)]"></div>
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3F%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>
        </div>
      )}

      <div className="relative z-10">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home fraction={fraction} />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/chef-onboarding" element={<ChefOnboarding />} />
            <Route path="/marketplace" element={<Marketplace />} />
            <Route path="/profile/:id" element={<ChefProfile />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/payment" element={<Payment />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/profile/settings" element={<ProfileSettings />} />
            <Route path="/chef/dashboard" element={<ChefDashboard />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </div>
  );
};



function App() {
  return (
    <SocketProvider>
      <Router>
        <AppContent />
      </Router>
    </SocketProvider>
  );
}

export default App;

