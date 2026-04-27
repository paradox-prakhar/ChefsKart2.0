import { ChefHat, Clock, Shield, Star } from 'lucide-react';
import useReveal from '../hooks/useReveal';

const FeatureItem = ({ icon, title, desc, index }) => {
  const [ref, isVisible] = useReveal({ threshold: 0.1, once: true });

  return (
    <div 
      ref={ref}
      className={`p-10 glass-card hover:-translate-y-4 group cursor-default ${
        isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-95'
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      <div className="w-16 h-16 rounded-2xl bg-[#bc5090]/10 flex items-center justify-center text-[#bc5090] mb-10 group-hover:bg-[#bc5090] group-hover:text-white transition-all duration-700 group-hover:rotate-[15deg] shadow-2xl shadow-[#bc5090]/10 border border-[#bc5090]/20">
        {icon}
      </div>
      <h3 className="text-2xl font-black text-white mb-5 tracking-tighter group-hover:text-gradient-warm transition-all duration-500">{title}</h3>
      <p className="text-slate-400 leading-relaxed text-lg font-light group-hover:text-slate-300 transition-colors">{desc}</p>
    </div>
  );
};

const Features = () => {
  const features = [
    { icon: <ChefHat size={32} />, title: 'Expert Chefs', desc: 'Verified professionals with years of high-end restaurant experience.' },
    { icon: <Clock size={32} />, title: 'Flexible Timing', desc: 'Book a chef for a single meal or long-term engagement on your schedule.' },
    { icon: <Shield size={32} />, title: 'Safe & Hygienic', desc: 'Comprehensive background checks and strict adherence to hygiene protocols.' },
    { icon: <Star size={32} />, title: 'Gourmet Quality', desc: 'Personalized menus tailored to your specific dietary needs and tastes.' },
  ];

  return (
    <section id="features" className="py-64 px-4 bg-transparent relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-32">
          <span className="text-[#bc5090] font-black tracking-[0.4em] uppercase text-[10px] mb-6 block">The Premium Standard</span>
          <h2 className="text-5xl md:text-8xl font-black mb-10 tracking-tighter leading-none">
            <span className="text-gradient-light">Why Choose</span> <br/>
            <span className="text-gradient-warm">ChefKart?</span>
          </h2>
          <div className="w-32 h-1.5 bg-gradient-to-r from-transparent via-white/20 to-transparent mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-4 flex flex-col gap-12">
            <FeatureItem {...features[0]} index={0} />
            <FeatureItem {...features[1]} index={1} />
          </div>

          <div className="hidden lg:block lg:col-span-4 h-full"></div>

          <div className="lg:col-span-4 flex flex-col gap-12">
            <FeatureItem {...features[2]} index={2} />
            <FeatureItem {...features[3]} index={3} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;

