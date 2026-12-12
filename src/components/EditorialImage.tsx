import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClassName?: string;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  aspectClassName = 'aspect-[4/3]',
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`${aspectClassName} flex flex-col items-center justify-center bg-[#121721] text-[#94A3B8] border border-white/8 ${className}`}
        role="img"
        aria-label={alt}
      >
        <BookOpen className="w-6 h-6 mb-2 text-[#38BDF8]/70" aria-hidden="true" />
        <span className="text-xs px-4 text-center">{alt}</span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#121721] ${aspectClassName} ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className="w-full h-full object-cover transition-transform duration-500 ease-out"
      />
    </div>
  );
}
