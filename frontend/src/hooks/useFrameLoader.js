import { useState, useEffect, useRef } from 'react';

const getBaseUrl = () => {
  const baseUrl = import.meta?.env?.BASE_URL || '/';
  return baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
};

const useFrameLoader = (
  frameCount,
  framePrefix = `${getBaseUrl()}frames/Generating_A_Realistic_Food_Video_`,
  frameSuffix = '.jpg'
) => {
  const [progress, setProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const framesRef = useRef([]);

  useEffect(() => {
    let isMounted = true;
    let loadedCount = 0;
    const imagesArray = new Array(frameCount);

    for (let i = 1; i <= frameCount; i++) {
      const frameNumber = i.toString().padStart(4, '0');
      const src = `${framePrefix}${frameNumber}${frameSuffix}`;
      
      const img = new Image();
      
      img.onload = () => {
        if (!isMounted) return;
        loadedCount++;
        const currentProgress = Math.round((loadedCount / frameCount) * 100);
        setProgress(currentProgress);
        
        if (loadedCount === frameCount) {
          setIsReady(true);
        }
      };

      img.onerror = () => {
        if (!isMounted) return;
        loadedCount++;
        console.warn(`[useFrameLoader] Frame ${i} failed: ${src}`);
        setProgress(Math.round((loadedCount / frameCount) * 100));
        if (loadedCount === frameCount) {
          setIsReady(true);
        }
      };

      img.src = src;
      imagesArray[i - 1] = img;
    }
    
    framesRef.current = imagesArray;

    return () => {
      isMounted = false;
    };
  }, [frameCount, framePrefix, frameSuffix]);

  return { frames: framesRef.current, progress, isReady };
};

export default useFrameLoader;
