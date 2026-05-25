import { useState } from 'react';

interface Props {
  youtubeId: string;
  fallbackImage: string;
  overlayOpacity?: number; // 0–100
}

export default function VideoBackground({ youtubeId, fallbackImage, overlayOpacity = 55 }: Props) {
  const [loaded, setLoaded] = useState(false);

  const src =
    `https://www.youtube.com/embed/${youtubeId}` +
    `?autoplay=1&mute=1&loop=1&playlist=${youtubeId}` +
    `&controls=0&showinfo=0&rel=0&modestbranding=1&iv_load_policy=3&disablekb=1&fs=0&playsinline=1`;

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Fallback image */}
      <img
        src={fallbackImage}
        alt=""
        className="absolute inset-0 w-full h-full object-cover transition-opacity duration-1000"
        style={{ opacity: loaded ? 0 : 1 }}
      />

      {/* YouTube iframe */}
      <div className="video-wrap" style={{ opacity: loaded ? 1 : 0, transition: 'opacity 1.5s ease' }}>
        <iframe
          src={src}
          title="bg"
          allow="autoplay; encrypted-media"
          onLoad={() => setLoaded(true)}
        />
      </div>

      {/* Overlay */}
      <div className="absolute inset-0" style={{ background: `rgba(0,0,0,${overlayOpacity / 100})` }} />
      {/* Bottom fade */}
      <div className="absolute bottom-0 inset-x-0 h-2/3 bg-gradient-to-t from-black to-transparent" />
      {/* Top fade */}
      <div className="absolute top-0 inset-x-0 h-24 bg-gradient-to-b from-black/50 to-transparent" />
    </div>
  );
}
