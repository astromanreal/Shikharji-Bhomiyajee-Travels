import { useState } from 'react';
import { Mountain } from 'lucide-react';

interface ResilientImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Shikharji Bhomiyajee Travels',
  fallbackSubtitle = 'Madhuban · Giridih · Jharkhand',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(!src);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#EFEFE9] text-[#525860] p-6 text-center ${className}`}
      >
        <Mountain className="w-8 h-8 text-[#1B4332]/60 mb-3" strokeWidth={1.5} />
        <p className="font-serif text-lg text-[#14181F] font-semibold leading-snug">
          {fallbackTitle}
        </p>
        <p className="text-xs text-[#525860] mt-1">{fallbackSubtitle}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
