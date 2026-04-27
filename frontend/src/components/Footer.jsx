import { ChefHat, Globe, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#00202e] border-t border-white/5 pt-24 pb-12 px-6 relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-11 h-11 bg-[#bc5090] rounded-xl flex items-center justify-center text-white border border-white/10 shadow-lg shadow-[#bc5090]/20">
                <ChefHat size={26} />
              </div>
              <span className="text-2xl font-black text-white tracking-tighter">
                CHEF<span className="text-[#bc5090]">KART</span>
              </span>
            </div>
            <p className="text-slate-400 text-lg max-w-sm mb-8 leading-relaxed font-light">
              Bringing the world's finest culinary experiences directly to your doorstep. Gourmet dining, simplified.
            </p>
            <div className="flex gap-4">
              {[Globe, Mail, Phone, MapPin].map((Icon, i) => (
                <a key={i} href="#" className="w-12 h-12 rounded-2xl border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-[#bc5090] hover:bg-[#bc5090]/10 transition-all duration-500 bg-white/[0.02]">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-8 text-lg tracking-tight">Services</h4>
            <ul className="space-y-4">
              {['One-time Dining', 'Party Catering', 'Regular Chef', 'Kitchen Setup'].map((item) => (
                <li key={item}><a href="#" className="text-slate-400 hover:text-[#bc5090] transition-colors font-light">{item}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-8 text-lg tracking-tight">Company</h4>
            <ul className="space-y-4">
              {['About Us', 'Careers', 'Partner with Us', 'Contact'].map((item) => (
                <li key={item}><a href="#" className="text-slate-400 hover:text-[#bc5090] transition-colors font-light">{item}</a></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-12 border-t border-white/5 text-slate-500 text-xs tracking-widest uppercase font-semibold">
          <p>© 2024 ChefKart Technologies. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

