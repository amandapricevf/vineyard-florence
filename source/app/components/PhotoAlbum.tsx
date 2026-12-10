"use client";

import { useRef } from "react";

export type AlbumPhoto = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

/**
 * A row of photos people can swipe or scroll through sideways, with arrow
 * buttons on larger screens. With no photos yet it shows soft placeholder
 * tiles and the `empty` note, so the section can go up before photos arrive.
 */
export function PhotoAlbum({ photos, label, empty }: {
  photos: AlbumPhoto[];
  /** Read out by screen readers, e.g. "Women’s ministry photos". */
  label: string;
  empty: string;
}) {
  const track = useRef<HTMLDivElement>(null);
  const scroll = (direction: 1 | -1) => {
    const el = track.current;
    if (el) el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: "smooth" });
  };

  if (photos.length === 0) {
    return (
      <div className="photo-album is-empty">
        <div className="photo-album-track" aria-hidden="true">
          {[0, 1, 2, 3].map((i) => <div className="photo-album-tile" key={i} />)}
        </div>
        <p className="photo-album-empty">{empty}</p>
      </div>
    );
  }

  return (
    <div className="photo-album">
      <div className="photo-album-track" ref={track} role="region" aria-label={label} tabIndex={0}>
        {photos.map((photo) => (
          <figure className="photo-album-tile" key={photo.src}>
            <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" decoding="async" />
          </figure>
        ))}
      </div>
      {photos.length > 1 && (
        <div className="photo-album-controls">
          <button type="button" onClick={() => scroll(-1)} aria-label="Previous photos">←</button>
          <button type="button" onClick={() => scroll(1)} aria-label="Next photos">→</button>
        </div>
      )}
    </div>
  );
}
