import React, { useState } from 'react';
import { Images, X, ZoomIn } from 'lucide-react';

export interface SectorGalleryPhoto {
  src: string;
  caption: string;
}

interface SectorMoreImagesSectionProps {
  title?: string;
  subtitle?: string;
  images: SectorGalleryPhoto[];
}

export const SectorMoreImagesSection: React.FC<SectorMoreImagesSectionProps> = ({
  title = 'More Images',
  subtitle,
  images,
}) => {
  const [lightboxImage, setLightboxImage] = useState<SectorGalleryPhoto | null>(null);

  const gridColsClass =
    images.length === 1
      ? 'grid-cols-1 max-w-xs mx-auto'
      : images.length === 2
        ? 'grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mx-auto'
        : images.length === 3
          ? 'grid-cols-2 sm:grid-cols-3 gap-4 max-w-3xl mx-auto'
          : images.length === 4
            ? 'grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl mx-auto'
            : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 max-w-5xl mx-auto';

  return (
    <section className="pt-6 space-y-6">
      <div className="flex items-center gap-3 border-b border-slate-200 pb-4">
        <div className="w-10 h-10 rounded-xl bg-[#0D3B66] text-[#D4AF37] flex items-center justify-center shrink-0">
          <Images className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#031322]">
            {title}
          </h2>
          {subtitle && (
            <p className="text-xs sm:text-sm text-slate-600">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      <div className={gridColsClass}>
        {images.map((item, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setLightboxImage(item)}
            className="group relative bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 text-left cursor-pointer"
          >
            <div className="aspect-[16/10] max-h-32 w-full overflow-hidden bg-slate-900">
              <img
                src={item.src}
                alt={item.caption}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="absolute top-3 right-3 bg-[#031322]/75 text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
              <ZoomIn className="w-4 h-4" />
            </div>
            <div className="px-3 py-2 bg-white border-t border-slate-100">
              <p className="text-[11px] leading-snug font-semibold text-slate-800 group-hover:text-[#0D3B66] transition-colors">
                {item.caption}
              </p>
            </div>
          </button>
        ))}
      </div>

      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <div
            className="relative max-w-5xl w-full bg-[#031322] rounded-2xl overflow-hidden border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              aria-label="Close image preview"
              className="absolute top-3 right-3 z-10 bg-black/70 hover:bg-[#D4AF37] text-white hover:text-slate-950 p-2 rounded-full transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={lightboxImage.src}
              alt={lightboxImage.caption}
              className="w-full max-h-[82vh] object-contain bg-black"
            />
            <div className="px-5 py-3 text-sm font-semibold text-slate-100 border-t border-white/10">
              {lightboxImage.caption}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
