import React from 'react';
import { useNavigate } from 'react-router-dom';
import { X } from 'lucide-react';
import { QuoteNowButton } from '../common/QuoteNowButton';

export interface LiveCategoryCardItem {
  title: string;
  image: string;
  items: string[];
}

interface SectorLiveCatalogViewProps {
  pageTitle: string;
  heroBannerImage: string;
  heroBannerAlt?: string;
  faqSlot?: React.ReactNode;
  categories: LiveCategoryCardItem[];
  moreImagesSlot?: React.ReactNode;
}

/**
 * Streamlined sector layout: Hero banner image -> FAQs -> horizontal live-image category cards
 * (image, side heading, item list, Quote Now button) -> More Images gallery.
 */
export const SectorLiveCatalogView: React.FC<SectorLiveCatalogViewProps> = ({
  pageTitle,
  heroBannerImage,
  heroBannerAlt,
  faqSlot,
  categories,
  moreImagesSlot,
}) => {
  const navigate = useNavigate();

  const handleCloseHero = () => {
    navigate('/');
    setTimeout(() => {
      const sectorsSection =
        document.getElementById('imports-exports-sectors') || document.getElementById('sectors');
      if (sectorsSection) {
        sectorsSection.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 500, behavior: 'smooth' });
      }
    }, 120);
  };

  return (
    <div>
      <div className="bg-[#031322] pt-[72px] sm:pt-[76px] lg:pt-[102px] border-b-2 border-[#D4AF37]">
        <div className="relative w-full">
          <button
            onClick={handleCloseHero}
            title="Close page and go back"
            aria-label="Close page and go back"
            className="absolute top-3 right-3 sm:top-4 sm:right-6 z-40 bg-[#0D3B66]/90 hover:bg-[#D4AF37] text-[#D4AF37] hover:text-slate-950 p-2 sm:p-2.5 rounded-full border-2 border-[#D4AF37]/80 hover:border-slate-950 shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer group flex items-center justify-center"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5 group-hover:rotate-90 transition-transform duration-300" />
            <span className="sr-only">Close</span>
          </button>
          <img
            src={heroBannerImage}
            alt={heroBannerAlt || pageTitle}
            decoding="async"
            fetchPriority="high"
            className="w-full h-auto block"
          />
        </div>
      </div>

      <section className="py-12 bg-[#F8F9FA] min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {faqSlot}

          <div className="space-y-6">
            {categories.map((category, idx) => (
              <article
                key={category.title}
                className="bg-white rounded-3xl border border-slate-200 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col md:flex-row items-stretch"
              >
                <div className="w-full md:w-72 lg:w-80 shrink-0 relative h-52 md:h-auto overflow-hidden bg-slate-100 flex items-center justify-center p-3">
                  <img
                    src={category.image}
                    alt={category.title}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover rounded-2xl transition-transform duration-500 hover:scale-105"
                  />
                </div>

                <div className="flex-1 p-6 sm:p-7 flex flex-col justify-between space-y-5">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-[#0D3B66] text-[#D4AF37] text-sm font-bold shrink-0">
                        {idx + 1}
                      </span>
                      <h2 className="text-xl sm:text-2xl font-bold font-serif text-[#031322] leading-tight">
                        {category.title}
                      </h2>
                    </div>

                    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2">
                      {category.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 leading-relaxed"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#0077B6] shrink-0 mt-2" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-end">
                    <QuoteNowButton itemName={category.title} />
                  </div>
                </div>
              </article>
            ))}
          </div>

          {moreImagesSlot}
        </div>
      </section>
    </div>
  );
};
