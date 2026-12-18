import { useEffect, useState } from 'react';

const FALLBACK = './images/placeholder.svg';

interface ImgProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
}

/**
 * Image with a graceful fallback: if a file is missing or fails to load
 * (for example after a move), a branded placeholder is shown instead of
 * a broken-image icon.
 */
export function Img({ src, alt, className, loading = 'lazy' }: ImgProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  return (
    <img
      src={failed ? FALLBACK : src}
      alt={alt}
      className={className}
      loading={loading}
      draggable={false}
      onError={() => setFailed(true)}
    />
  );
}
