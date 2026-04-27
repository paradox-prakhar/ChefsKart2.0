import ScrollCanvas from './ScrollCanvas';

const Hero = ({ scrollFraction }) => {
  // Since scrollFraction is now global (0 to 1 for the whole page),
  // we scale it up for Hero-specific animations which happen at the start.
  // Assuming Hero + some extra space is about 20% of the total page height.
  const heroProgress = Math.min(1, scrollFraction * 5); 

  return (
    <section className="relative w-full min-h-[220vh]">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        {/* No local ScrollCanvas here, using the global one in App.jsx */}
        <div className="absolute inset-0 bg-[#00202e]/18 backdrop-blur-[0.5px] pointer-events-none z-[1]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(188,80,144,0.08),transparent_70%)] pointer-events-none z-[1]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,rgba(255,166,0,0.05),transparent_55%)] pointer-events-none z-[1]"></div>
        
        {/* Main Title Section */}
        <div 
        className="relative flex flex-col items-center justify-center text-center px-4 pointer-events-none z-10"
          style={{ 
            opacity: Math.max(0, 1 - heroProgress * 2),
            transform: `translateY(${-heroProgress * 100}px)`
          }}
        >
          <div className="relative">
            <div className="absolute -inset-20 bg-[#bc5090]/10 blur-[120px] rounded-full pointer-events-none"></div>
            <h1 className="relative text-7xl md:text-[10rem] font-black mb-6 tracking-tighter leading-none select-none">
              <span className="text-gradient-light">CHEF</span><span className="text-[#ffd380] drop-shadow-[0_0_30px_rgba(0,0,0,0.35)]">KART</span>
            </h1>
          </div>
          <div className="h-[2.5px] w-48 bg-white/10 mb-12"></div>
          <p className="text-lg md:text-3xl max-w-4xl font-black tracking-[0.2em] uppercase mb-4">
            <span className="text-gradient-light">The Gold Standard of</span> <span className="text-gradient-warm">Home Dining</span>
          </p>
          <p className="text-slate-400 text-sm md:text-base max-w-xl font-light tracking-[0.3em] uppercase opacity-70">
            Professional Culinary Excellence at your doorstep
          </p>
        </div>

        {/* Secondary Story Section */}
        <div 
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-8 pointer-events-none z-10"
          style={{ 
            opacity: Math.max(0, Math.min(1, (heroProgress - 0.5) * 4)),
            transform: `translateY(${(0.8 - heroProgress) * 100}px)`
          }}
        >
          <h2 className="text-5xl md:text-8xl font-black mb-8 leading-[0.9] tracking-tighter">
            <span className="text-gradient-light">A New Era of</span> <br/>
            <span className="text-gradient-warm italic">Private Dining</span>
          </h2>
          <p className="text-slate-400 text-lg md:text-2xl max-w-3xl leading-relaxed font-light">
            Indulge in a world-class gastronomic journey, meticulously crafted in the intimate comfort of your own home by our master chefs.
          </p>
        </div>

        {/* Global Progress Indicator (Bottom Left) */}
        <div className="absolute bottom-12 left-12 md:left-24 flex items-center gap-6 pointer-events-none">
          <div className="flex flex-col gap-1">
            <span className="text-gradient-warm font-black text-4xl tracking-tighter">
              {Math.round(scrollFraction * 100).toString().padStart(2, '0')}
            </span>
            <div className="w-12 h-[2px] bg-white/10">
              <div 
                className="h-full bg-[#bc5090] transition-all duration-300 shadow-[0_0_10px_rgba(188,80,144,1)]" 
                style={{ width: `${scrollFraction * 100}%` }}
              ></div>
            </div>
          </div>
          <div className="text-white/30 text-[10px] tracking-[0.3em] uppercase rotate-90 origin-left translate-x-4 font-semibold">
            Global Experience
          </div>
        </div>

        {/* Scroll Indicator */}
        <div 
          className="absolute bottom-12 left-1/2 -translate-x-1/2 transition-all duration-700"
          style={{ 
            opacity: 1 - heroProgress * 4,
            transform: `translate(-50%, ${heroProgress * 50}px)`
          }}
        >
          <div className="flex flex-col items-center gap-4">
            <span className="text-white/30 text-[10px] tracking-[0.2em] uppercase font-semibold">Experience Below</span>
            <div className="w-6 h-12 border-2 border-white/10 rounded-full flex justify-center p-1.5 backdrop-blur-sm">
              <div className="w-1 h-3 bg-[#bc5090] rounded-full animate-bounce shadow-[0_0_10px_#bc5090]"></div>
            </div>
          </div>
        </div>


      </div>
    </section>
  );
};

export default Hero;

