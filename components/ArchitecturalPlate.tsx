'use client';

import Image from 'next/image';
import { MEDIA_ASSETS, type MediaKey } from '@/lib/media-gallery';

interface ArchitecturalPlateProps {
  mediaKey: MediaKey;
  alt?: string;
  className?: string;
  sizes?: string;
  hoverZoom?: boolean;
  priority?: boolean;
}

export default function ArchitecturalPlate({
  mediaKey,
  alt,
  className = 'aspect-[16/10]',
  sizes = '(max-width: 768px) 100vw, 50vw',
  hoverZoom = false,
  priority = false,
}: ArchitecturalPlateProps) {
  const asset = MEDIA_ASSETS[mediaKey];
  const isStaticImport = typeof asset.src !== 'string';

  return (
    <div
      className={`relative w-full overflow-hidden bg-[#ECEAE4] ${className}`}
    >
      <Image
        src={asset.src}
        alt={alt ?? asset.alt}
        fill
        priority={priority}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        quality={82}
        placeholder={isStaticImport ? 'blur' : 'empty'}
        sizes={sizes}
        referrerPolicy="no-referrer"
        style={{ objectPosition: asset.objectPosition ?? 'center center' }}
        className={`object-cover will-change-transform ${
          hoverZoom
            ? 'transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]'
            : ''
        }`}
      />
    </div>
  );
}
