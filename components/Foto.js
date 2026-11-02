// Pembungkus next/image untuk foto di public/images (varian WebP statis lewat image-loader.js).
import Image from 'next/image';

export default function Foto({ src, alt, sizes, priority = false, posisi, className = '' }) {
  return (
    <Image
      src={`/images/${src}.webp`}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={`object-cover ${className}`}
      style={posisi ? { objectPosition: posisi } : undefined}
    />
  );
}
