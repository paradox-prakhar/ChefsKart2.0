import { useEffect, useRef } from 'react';
import useFrameLoader from '../hooks/useFrameLoader';

const ScrollCanvas = ({ scrollFraction }) => {
  const canvasRef = useRef(null);
  const { frames, progress, isReady } = useFrameLoader(81);
  const scrollFractionRef = useRef(scrollFraction);
  const framesRef = useRef(frames);
  const currentFrameRef = useRef(0);
  const requestRef = useRef();

  // Keep refs in sync with props/state for high-frequency access in the loop
  useEffect(() => {
    scrollFractionRef.current = scrollFraction;
  }, [scrollFraction]);

  useEffect(() => {
    framesRef.current = frames;
  }, [frames]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext('2d');

    const render = () => {
      const totalFrames = 81;
      const targetFrame = Math.max(0, Math.min(totalFrames - 1, Math.floor(scrollFractionRef.current * (totalFrames - 1))));
      
      // Interpolate for ultra-smooth movement
      currentFrameRef.current += (targetFrame - currentFrameRef.current) * 0.1;
      
      const frameIndex = Math.round(currentFrameRef.current);
      const framesList = framesRef.current;
      
      if (framesList && framesList.length > 0) {
        const img = framesList[frameIndex];

        if (img && img.complete && img.naturalWidth > 0) {
          const canvasAspect = canvas.width / canvas.height;
          const imgAspect = img.width / img.height;
          
          let drawWidth, drawHeight, offsetX, offsetY;
          
          if (canvasAspect > imgAspect) {
            drawWidth = canvas.width;
            drawHeight = canvas.width / imgAspect;
            offsetX = 0;
            offsetY = (canvas.height - drawHeight) / 2;
          } else {
            drawWidth = canvas.height * imgAspect;
            drawHeight = canvas.height;
            offsetX = (canvas.width - drawWidth) / 2;
            offsetY = 0;
          }
          
          context.clearRect(0, 0, canvas.width, canvas.height);
          context.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
        } else {
          // Fallback: search for nearest loaded frame
          for (let offset = 1; offset < 20; offset++) {
            const prev = framesList[Math.max(0, frameIndex - offset)];
            const next = framesList[Math.min(totalFrames - 1, frameIndex + offset)];
            const fallback = (prev && prev.complete && prev.naturalWidth > 0) ? prev :
                             (next && next.complete && next.naturalWidth > 0) ? next : null;
            
            if (fallback) {
              const canvasAspect = canvas.width / canvas.height;
              const imgAspect = fallback.width / fallback.height;
              let dw, dh, ox, oy;
              if (canvasAspect > imgAspect) {
                dw = canvas.width; dh = canvas.width / imgAspect; ox = 0; oy = (canvas.height - dh) / 2;
              } else {
                dw = canvas.height * imgAspect; dh = canvas.height; ox = (canvas.width - dw) / 2; oy = 0;
              }
              context.clearRect(0, 0, canvas.width, canvas.height);
              context.drawImage(fallback, ox, oy, dw, dh);
              break;
            }
          }
        }
      }

      requestRef.current = requestAnimationFrame(render);
    };

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    handleResize();
    
    requestRef.current = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(requestRef.current);
      window.removeEventListener('resize', handleResize);
    };
  }, []); 

  return (
    <>
      {/* Global Loader */}
      {progress < 100 && (
        <div className="absolute inset-0 flex items-center justify-center bg-brand z-[200] text-white">
          <div className="absolute inset-0 bg-[#00202e]/78"></div>
          <div className="flex flex-col items-center gap-10">
            <div className="relative w-40 h-40">
              <div className="absolute inset-0 border-2 border-white/5 rounded-full"></div>
              <svg className="w-full h-full -rotate-90">
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  fill="none"
                  stroke="#ffa600"
                  strokeWidth="4"
                  strokeDasharray="440"
                  strokeDashoffset={440 - (440 * progress) / 100}
                  className="transition-all duration-300 ease-out"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center text-4xl font-black">
                {progress}%
              </div>
            </div>
            <div className="text-center">
              <h3 className="text-2xl font-bold tracking-tighter mb-2 text-white">CHEFKART</h3>
              <p className="text-slate-400 text-[10px] tracking-widest uppercase font-semibold">Initializing Cinematic Experience</p>
            </div>
          </div>
        </div>
      )}
      
      <canvas
        ref={canvasRef}
        data-testid="scroll-canvas"
        className="absolute inset-0 w-full h-full block z-[10] border-4 border-red-500/20"
      />
    </>
  );
};

export default ScrollCanvas;
