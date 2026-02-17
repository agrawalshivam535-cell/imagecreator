import React, { useState, useRef, MouseEvent } from 'react';
import { ZoomIn } from 'lucide-react';

interface ImageZoomProps {
  src: string;
  alt?: string;
}

export const ImageZoom: React.FC<ImageZoomProps> = ({ src, alt }) => {
  const [isHovering, setIsHovering] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const { left, top, width, height } = containerRef.current.getBoundingClientRect();
    
    // Calculate percentage position
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;

    setPosition({ x, y });
  };

  return (
    <div 
      className="relative w-full overflow-hidden rounded-xl border border-dark-700 bg-black group cursor-crosshair shadow-2xl"
      ref={containerRef}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      onMouseMove={handleMouseMove}
    >
      {/* Base Image */}
      <img 
        src={src} 
        alt={alt} 
        className="w-full h-auto object-contain max-h-[500px]" 
      />

      {/* Zoom Indicator Hint (Hidden when hovering) */}
      {!isHovering && (
        <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md text-white p-2 rounded-lg pointer-events-none opacity-70">
           <ZoomIn className="w-5 h-5" />
        </div>
      )}

      {/* Magnified Layer */}
      {isHovering && (
        <div 
          className="absolute inset-0 w-full h-full pointer-events-none"
          style={{
            backgroundImage: `url(${src})`,
            backgroundPosition: `${position.x}% ${position.y}%`,
            backgroundSize: '250%', // Magnification level
            backgroundRepeat: 'no-repeat'
          }}
        />
      )}
    </div>
  );
};