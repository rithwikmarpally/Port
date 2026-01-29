"use client";

import { useEffect, useRef, useState, useCallback } from "react";

interface ScrollFramesProps {
  frameCount: number;
  framePath: string;
  frameExtension?: string;
  children?: React.ReactNode;
}

export default function ScrollFrames({ 
  frameCount, 
  framePath,
  frameExtension = "jpg",
  children
}: ScrollFramesProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef(0);

  // Generate frame filename with padding
  const getFramePath = useCallback((index: number) => {
    const paddedIndex = String(index).padStart(3, '0');
    return `${framePath}_${paddedIndex}.${frameExtension}`;
  }, [framePath, frameExtension]);

  // Preload all images
  useEffect(() => {
    let loadedCount = 0;
    const images: HTMLImageElement[] = [];

    const preloadImage = (index: number): Promise<HTMLImageElement> => {
      return new Promise((resolve) => {
        const img = new Image();
        const src = getFramePath(index);
        
        img.onload = () => {
          loadedCount++;
          setLoadProgress(Math.round((loadedCount / frameCount) * 100));
          images[index] = img;
          resolve(img);
        };
        img.onerror = () => {
          console.warn(`Failed to load frame ${index}: ${src}`);
          loadedCount++;
          setLoadProgress(Math.round((loadedCount / frameCount) * 100));
          // Create empty image as placeholder
          images[index] = img;
          resolve(img);
        };
        img.src = src;
      });
    };

    const loadAllImages = async () => {
      const promises = Array.from({ length: frameCount }, (_, i) => preloadImage(i));
      await Promise.all(promises);
      imagesRef.current = images;
      setIsLoaded(true);
    };

    loadAllImages();
  }, [frameCount, getFramePath]);

  // Draw frame on canvas
  const drawFrame = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d', { alpha: false });
    const img = imagesRef.current[frameIndex];

    if (!canvas || !ctx || !img || !img.complete || img.naturalWidth === 0) {
      return;
    }

    // Set canvas size to window size
    if (canvas.width !== window.innerWidth || canvas.height !== window.innerHeight) {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    // Calculate dimensions to cover the canvas
    const canvasAspect = canvas.width / canvas.height;
    const imgAspect = img.naturalWidth / img.naturalHeight;

    let drawWidth, drawHeight, drawX, drawY;

    if (imgAspect > canvasAspect) {
      // Image is wider - fit by height
      drawHeight = canvas.height;
      drawWidth = drawHeight * imgAspect;
      drawX = (canvas.width - drawWidth) / 2;
      drawY = 0;
    } else {
      // Image is taller - fit by width
      drawWidth = canvas.width;
      drawHeight = drawWidth / imgAspect;
      drawX = 0;
      drawY = (canvas.height - drawHeight) / 2;
    }

    // Draw with black background
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
  }, []);

  // Handle scroll
  useEffect(() => {
    if (!isLoaded || imagesRef.current.length === 0) return;

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      
      // Calculate scroll progress (0 to 1)
      const scrollProgress = Math.max(0, Math.min(1, scrollTop / docHeight));
      
      // Calculate frame index
      const frameIndex = Math.min(
        Math.floor(scrollProgress * (frameCount - 1)),
        frameCount - 1
      );

      // Only redraw if frame changed
      if (frameIndex !== currentFrameRef.current && imagesRef.current[frameIndex]) {
        currentFrameRef.current = frameIndex;
        requestAnimationFrame(() => drawFrame(frameIndex));
      }
    };

    const handleResize = () => {
      requestAnimationFrame(() => drawFrame(currentFrameRef.current));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    
    // Initial draw
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, [isLoaded, frameCount, drawFrame]);

  return (
    <>
      {/* Canvas for frames */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 w-full h-full z-0"
        style={{ display: isLoaded ? 'block' : 'none' }}
      />
      
      {/* Subtle dark overlay for text readability */}
      <div className="fixed inset-0 w-full h-full z-[1] bg-black/40 pointer-events-none" />
      
      {/* Loading Overlay */}
      {!isLoaded && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black gap-4">
          <div className="loading-spinner"></div>
          <div className="text-white/60 text-sm">Loading... {loadProgress}%</div>
          <div className="w-48 h-1 bg-white/10 rounded-full overflow-hidden">
            <div 
              className="h-full bg-white transition-all duration-300"
              style={{ width: `${loadProgress}%` }}
            />
          </div>
        </div>
      )}

      {/* Content Overlay */}
      <div ref={containerRef} className="relative z-10">
        {children}
      </div>
    </>
  );
}
