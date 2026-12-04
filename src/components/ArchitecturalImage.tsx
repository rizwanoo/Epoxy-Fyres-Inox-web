import React, { useState } from 'react';
import { Layers } from 'lucide-react';

interface ArchitecturalImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  onClick?: () => void;
}

export const ArchitecturalImage: React.FC<ArchitecturalImageProps> = ({
  src,
  alt,
  title,
  className = '',
  imgClassName = '',
  priority = false,
  onClick,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-[#EDF1F4] via-[#FAF8F2] to-[#B9C2CB]/45 flex flex-col items-center justify-center p-8 text-center ${className}`}
      >
        <Layers className="w-8 h-8 text-[#77838F] mb-3" strokeWidth={1.5} aria-hidden="true" />
        <p className="font-display font-bold text-base text-[#303B46]">{title || alt}</p>
        <p className="text-xs text-[#77838F] mt-1">Epoxy Fyres Inox Surface Reference</p>
      </div>
    );
  }

  return (
    <div
      onClick={onClick}
      className={`relative overflow-hidden bg-[#EDF1F4] ${onClick ? 'cursor-zoom-in' : ''} ${className}`}
    >
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover block ${imgClassName}`}
      />
    </div>
  );
};
