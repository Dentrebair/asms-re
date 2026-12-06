"use client";

import { useState } from "react";
import { Lightbox } from "@astryxdesign/core/Lightbox";
import { Button } from "@astryxdesign/core/Button";
import { Images } from "lucide-react";

type Photo = { src: string; srcSmall: string; alt: string };

/**
 * True from the first time the Lightbox opens. Even closed, the Lightbox keeps the current
 * and next photos at full size in the page, so it is left out until a visitor asks for it;
 * after that it stays, so it can play its closing animation.
 */
function useLightboxOnDemand(open: boolean) {
  const [used, setUsed] = useState(false);
  if (open && !used) setUsed(true);
  return used || open;
}

/**
 * The property photos: a mosaic of up to five across the top (the first loads with high priority,
 * since it is the page's largest paint), and every photo opens in the Astryx Lightbox,
 * which pages, zooms and closes with Escape.
 */
export function Gallery({ photos, title }: { photos: Photo[]; title: string }) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const lightbox = useLightboxOnDemand(open);
  const media = photos.map((p) => ({ src: p.src, alt: p.alt || title }));
  const show = (i: number) => { setIndex(i); setOpen(true); };
  const top = photos.slice(0, 5);

  return (
    <>
      <section className="gallery" data-count={top.length} aria-label="Property gallery">
        {top.map((p, i) => (
          <figure key={p.src}>
            <button type="button" className="gallery-open" onClick={() => show(i)} aria-label={`Open photo ${i + 1} of ${photos.length}`}>
              {i === 0 ? (
                // Phones (one column, under 700px) get the 800px photo: about half the bytes
                // of the large one, and still sharp at 2x.
                <picture>
                  <source media="(max-width: 700px)" srcSet={p.srcSmall} />
                  <img src={p.src} alt={p.alt || title} fetchPriority="high" />
                </picture>
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={p.srcSmall} alt={p.alt || title} loading="lazy" decoding="async" />
              )}
            </button>
          </figure>
        ))}
        {photos.length > 1 && (
          <span className="gallery-more">
            <Button label={`View all ${photos.length} photos`} variant="secondary" elevation="med" icon={<Images size={16} />} onClick={() => show(0)} />
          </span>
        )}
      </section>
      {lightbox && <Lightbox isOpen={open} onOpenChange={setOpen} media={media} index={index} onIndexChange={setIndex} hasZoom />}
    </>
  );
}

/** Every photo as a thumbnail grid; each opens the Lightbox at that photo. */
export function PhotoGrid({ photos, title }: { photos: Photo[]; title: string }) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const lightbox = useLightboxOnDemand(open);
  return (
    <>
      <div className="photo-grid">
        {photos.map((p, i) => (
          <button key={p.src} type="button" onClick={() => { setIndex(i); setOpen(true); }} aria-label={`Open photo ${i + 1}: ${p.alt || title}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.srcSmall} alt="" loading="lazy" decoding="async" />
          </button>
        ))}
      </div>
      {lightbox && <Lightbox isOpen={open} onOpenChange={setOpen} media={photos.map((p) => ({ src: p.src, alt: p.alt || title }))} index={index} onIndexChange={setIndex} hasZoom />}
    </>
  );
}
