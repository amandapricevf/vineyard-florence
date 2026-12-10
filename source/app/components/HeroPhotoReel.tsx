import type { CSSProperties } from "react";

export type ReelPhoto = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

/**
 * A strip of photos that scrolls by itself, for the right side of a page's
 * green header. It pauses while someone hovers over it, and stays still (and
 * can be swiped instead) for visitors who ask their device for less motion.
 * With no photos it shows nothing.
 */
export function HeroPhotoReel({ photos, label }: { photos: ReelPhoto[]; label: string }) {
  if (photos.length === 0) return null;

  // Repeat short lists so the strip is always wider than the space it fills.
  const group = photos.length >= 6 ? photos : Array.from({ length: Math.ceil(6 / photos.length) }, () => photos).flat();
  const style = { "--reel-duration": `${group.length * 7}s` } as CSSProperties;

  return (
    <div className="hero-photo-reel" role="region" aria-label={label} tabIndex={0}>
      <div className="hero-photo-reel-track" style={style}>
        {[0, 1].map((copy) => (
          <div className="hero-photo-reel-group" aria-hidden={copy === 1} key={copy}>
            {group.map((photo, index) => (
              <figure className="hero-photo-reel-photo" key={`${photo.src}-${index}`}>
                <img
                  src={photo.src}
                  alt={copy === 0 && index < photos.length ? photo.alt : ""}
                  width={photo.width}
                  height={photo.height}
                  decoding="async"
                  draggable="false"
                />
              </figure>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
