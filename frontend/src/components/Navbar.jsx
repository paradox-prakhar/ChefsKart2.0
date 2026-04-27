import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, ChefHat, User, LogOut } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const user = (() => {
    try {
      const userInfo = localStorage.getItem('userInfo');
      return userInfo ? JSON.parse(userInfo) : null;
    } catch {
      return null;
    }
  })();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Experience', href: '/' },
    { name: 'Marketplace', href: '/marketplace' },
    { name: 'Dashboard', href: '/dashboard' },
    { name: 'Join Us', href: '/register' },
  ];

  const handleLogout = () => {
    localStorage.removeItem('userInfo');
    navigate('/login');
  };

  return (
    <nav 
      className={`fixed top-0 w-full z-[100] transition-all duration-700 ${
        isScrolled 
          ? 'py-4 bg-transparent border-b border-white/5' 
          : 'py-8 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group cursor-pointer">
          <div className="w-11 h-11 bg-[#bc5090] rounded-2xl flex items-center justify-center text-white shadow-xl shadow-[#bc5090]/30 group-hover:rotate-[15deg] transition-transform duration-500 border border-white/20">
            <ChefHat size={26} />
          </div>
          <span className="text-2xl font-black text-white tracking-tighter" style={{ fontFamily: 'var(--font-serif)' }}>
            CHEF<span className="text-[#bc5090]">KART</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-12">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.href} 
              className="text-slate-200 hover:text-white font-medium transition-all relative group py-2 text-xs tracking-[0.2em] uppercase"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#bc5090] transition-all duration-500 group-hover:w-full shadow-[0_0_10px_rgba(188,80,144,0.8)]"></span>
            </Link>
          ))}

          {user ? (
            <div className="flex items-center gap-4 pl-4 border-l border-white/10">
              <Link 
                to="/dashboard" 
                className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
              >
                <div className="w-8 h-8 rounded-lg bg-[#bc5090]/20 flex items-center justify-center text-[#bc5090]">
                  <User size={16} />
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest">{user.name.split(' ')[0]}</span>
              </Link>
              <button 
                onClick={handleLogout}
                className="text-slate-500 hover:text-red-400 transition-colors"
              >
                <LogOut size={16} />
              </button>
            </div>
          ) : (
            <Link to="/login" className="bg-[#bc5090] hover:bg-[#8a508f] text-white px-8 py-3 rounded-xl font-black text-sm hover:scale-105 transition-all shadow-lg shadow-[#bc5090]/20 border border-white/10 active:scale-95">
              Book Experience
            </Link>
          )}
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white p-2 hover:bg-white/5 rounded-xl transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div 
        className={`fixed inset-0 glass z-[90] transition-all duration-700 md:hidden flex flex-col items-center justify-center gap-10 ${
          isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        {navLinks.map((link, i) => (
          <Link 
            key={link.name} 
            to={link.href} 
            className={`text-5xl font-black text-white hover:text-[#bc5090] transition-all transform tracking-tighter ${
              isMobileMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}
            style={{ transitionDelay: `${i * 100}ms` }}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            {link.name}
          </Link>
        ))}
        {user ? (
          <Link to="/dashboard" className="bg-[#bc5090] text-white text-xl px-16 py-5 mt-12 rounded-2xl font-black shadow-2xl">
            My Dashboard
          </Link>
        ) : (
          <Link to="/login" className="bg-[#bc5090] text-white text-xl px-16 py-5 mt-12 rounded-2xl font-black shadow-2xl">
            Book Now
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

