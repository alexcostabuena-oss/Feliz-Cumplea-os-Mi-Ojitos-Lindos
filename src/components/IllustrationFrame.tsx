import { useState } from 'react';
import { Heart } from 'lucide-react';

interface IllustrationFrameProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  fallbackTitle: string;
}

export function IllustrationFrame({
  src,
  alt,
  className = '',
  imgClassName = 'h-full w-full object-cover',
  fallbackTitle,
}: IllustrationFrameProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#3D1E6E] via-[#2B1452] to-[#1A0B33] p-6 text-center text-[#EADDFE] ${className}`}
      >
        <Heart className="mb-3 h-10 w-10 text-[#CFAFFF]" strokeWidth={1.5} />
        <p className="font-display text-lg font-medium">{fallbackTitle}</p>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={imgClassName}
      />
    </div>
  );
}
