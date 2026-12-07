import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Factory, Sparkles, X } from 'lucide-react';
import { PageHeader } from '../layout/PageHeader';
import { QuoteNowButton } from '../common/QuoteNowButton';

export interface SectorCatalogItem {
  id: string;
  name: string;
  image: string;
  filterGroup?: string;
  process: string;
  tags?: string[];
  highlightText?: string;
  highlightBullets?: string[];
  keyHighlights?: string[];
}

export interface SectorFilterGroup {
  value: string;
  label: string;
}

interface SectorCatalogViewProps {
  pageTitle: string;
  breadcrumbText: string;
  headerImage?: string;
  heroBannerImage?: string;
  heroBannerAlt?: string;
  afterFiltersSlot?: React.ReactNode;
  afterProductsSlot?: React.ReactNode;
  filterLabel: string;
  allFilterLabel: string;
  filterHeaderIcon?: React.ReactNode;
  extraFilterGroups?: SectorFilterGroup[];
  separateGroupButtons?: boolean;
  scrollableFilters?: boolean;
  getFilterButtonLabel?: (item: SectorCatalogItem) => string;
  imageVariant?: 'tall-contain' | 'tall-cover' | 'compact-cover';
  processLabel: string;
  processIcon?: React.ReactNode;
  tagsLabel?: string;
  highlightLabel: string;
  highlightTone?: 'amber' | 'sky' | 'emerald';
  badgeText?: string;
  badgeIcon?: React.ReactNode;
  badgeClassName?: string;
  items: SectorCatalogItem[];
}

const HIGHLIGHT_STYLES = {
  amber: {
    box: 'bg-[#FFFBEB] border-amber-200/80',
    heading: 'text-amber-900',
    icon: 'text-amber-600',
  },
  sky: {
    box: 'bg-[#E0F2FE] border-sky-200',
    heading: 'text-[#0369A1]',
    icon: 'text-[#0284C7]',
  },
  emerald: {
    box: 'bg-[#F0FDF4] border-emerald-200',
    heading: 'text-emerald-900',
    icon: 'text-emerald-600',
  },
};

export const SectorCatalogView: React.FC<SectorCatalogViewProps> = ({
  pageTitle,
  breadcrumbText,
  headerImage,
  heroBannerImage,
  heroBannerAlt,
  afterFiltersSlot,
  afterProductsSlot,
  filterLabel,
  allFilterLabel,
  filterHeaderIcon,
  extraFilterGroups,
  separateGroupButtons = false,
  scrollableFilters = false,
  getFilterButtonLabel,
  imageVariant = 'tall-contain',
  processLabel,
  processIcon,
  tagsLabel,
  highlightLabel,
  highlightTone = 'amber',
  badgeText,
  badgeIcon,
  badgeClassName = 'bg-sky-50 text-[#0077B6] border-sky-200',
  items,
}) => {
  const [activeTab, setActiveTab] = useState<string>('all');
  const navigate = useNavigate();

  const handleCloseHero = () => {
    navigate('/');
    setTimeout(() => {
      const sectorsSection = document.getElementById('imports-exports-sectors') || document.getElementById('sectors');
      if (sectorsSection) {
        sectorsSection.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 500, behavior: 'smooth' });
      }
    }, 120);
  };

  const filteredItems =
    activeTab === 'all'
      ? items
      : items.filter((item) => item.filterGroup === activeTab || item.id === activeTab);

  const tone = HIGHLIGHT_STYLES[highlightTone];

  const imageColClass =
    imageVariant === 'compact-cover'
      ? 'w-full md:w-64 lg:w-72 shrink-0 relative h-52 md:h-auto overflow-hidden bg-slate-100 flex items-center justify-center p-3'
      : 'w-full md:w-[380px] lg:w-[440px] shrink-0 relative h-72 md:h-auto min-h-[300px] md:min-h-[360px] overflow-hidden bg-slate-50/80 flex items-center justify-center p-4';

  const imgClass =
    imageVariant === 'compact-cover'
      ? 'w-full h-full object-cover rounded-2xl transition-transform duration-500 hover:scale-105'
      : imageVariant === 'tall-cover'
        ? 'w-full h-full max-h-[380px] sm:max-h-[420px] object-cover rounded-2xl drop-shadow-md transition-transform duration-500 hover:scale-105'
        : 'w-full h-full max-h-[380px] sm:max-h-[420px] object-contain rounded-2xl drop-shadow-md transition-transform duration-500 hover:scale-105';

  const renderFilterPill = (value: string, label: string, subtle = false) => {
    const isSelected = activeTab === value;
    const classes = subtle
      ? isSelected
        ? 'bg-[#0077B6] text-white shadow-sm'
        : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200/80'
      : isSelected
        ? 'bg-[#0D3B66] text-[#D4AF37] shadow-md'
        : 'bg-slate-100 hover:bg-slate-200 text-slate-700';

    return (
      <button
        key={value}
        onClick={() => setActiveTab(value)}
        className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${classes}`}
      >
        {label}
      </button>
    );
  };

  return (
    <div>
      {heroBannerImage ? (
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
      ) : (
        <PageHeader
          title={pageTitle}
          breadcrumbText={breadcrumbText}
          bgImage={headerImage}
          compact={true}
        />
      )}

      <section className="py-12 bg-[#F8F9FA] min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-md space-y-3">
            {filterHeaderIcon ? (
              <div className="flex items-center gap-2">
                {filterHeaderIcon}
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  {filterLabel}
                </span>
              </div>
            ) : (
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                {filterLabel}
              </span>
            )}

            {separateGroupButtons && extraFilterGroups ? (
              <>
                <div className="flex flex-wrap gap-2 pb-2 border-b border-slate-100">
                  {renderFilterPill('all', allFilterLabel)}
                  {extraFilterGroups.map((group) => renderFilterPill(group.value, group.label))}
                </div>
                <div className="flex flex-wrap gap-2">
                  {items.map((item) =>
                    renderFilterPill(
                      item.id,
                      getFilterButtonLabel ? getFilterButtonLabel(item) : item.name,
                      true
                    )
                  )}
                </div>
              </>
            ) : (
              <div
                className={`flex flex-wrap gap-2 ${
                  scrollableFilters ? 'max-h-48 overflow-y-auto pr-1 scrollbar-thin' : ''
                }`}
              >
                {renderFilterPill('all', allFilterLabel)}
                {extraFilterGroups?.map((group) => renderFilterPill(group.value, group.label))}
                {items.map((item) =>
                  renderFilterPill(
                    item.id,
                    getFilterButtonLabel ? getFilterButtonLabel(item) : item.name
                  )
                )}
              </div>
            )}
          </div>

          {afterFiltersSlot}

          <div className="space-y-8">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-3xl border border-slate-200 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col md:flex-row items-stretch"
              >
                <div className={imageColClass}>
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className={imgClass}
                  />
                </div>

                <div className="flex-1 p-6 sm:p-7 space-y-5 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-4">
                      <h2 className="text-xl sm:text-2xl font-bold font-serif text-[#031322] leading-tight">
                        {item.name}
                      </h2>
                      {badgeText && (
                        <span
                          className={`shrink-0 border text-[11px] font-bold px-3 py-1 rounded-full flex items-center gap-1 ${badgeClassName}`}
                        >
                          {badgeIcon} {badgeText}
                        </span>
                      )}
                    </div>

                    <div className="bg-[#F8FAFC] rounded-2xl p-4 border border-slate-200 space-y-2">
                      <h4 className="text-xs font-bold text-[#0D3B66] uppercase tracking-wider flex items-center gap-2">
                        {processIcon || <Factory className="w-4 h-4 text-[#0077B6]" />}
                        {processLabel}
                      </h4>
                      <p className="text-xs text-slate-700 leading-relaxed font-sans">
                        {item.process}
                      </p>
                    </div>

                    {tagsLabel && item.tags && item.tags.length > 0 && (
                      <div className="space-y-2">
                        <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                          {tagsLabel}
                        </h4>
                        <div className="flex flex-wrap gap-1.5">
                          {item.tags.map((tag, i) => (
                            <span
                              key={i}
                              className="text-[11px] bg-slate-100 text-slate-700 px-2.5 py-1 rounded-lg font-medium border border-slate-200"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className={`rounded-2xl p-4 border space-y-1.5 ${tone.box}`}>
                      <h4
                        className={`text-xs font-bold uppercase tracking-wider flex items-center gap-2 ${tone.heading}`}
                      >
                        <Sparkles className={`w-4 h-4 ${tone.icon}`} />
                        {highlightLabel}
                      </h4>
                      {item.highlightBullets ? (
                        <ul className="text-xs text-slate-700 leading-relaxed font-sans list-disc list-inside space-y-1">
                          {item.highlightBullets.map((bullet, i) => (
                            <li key={i}>{bullet}</li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-xs text-slate-700 leading-relaxed font-sans">
                          {item.highlightText}
                        </p>
                      )}
                    </div>

                    {item.keyHighlights && item.keyHighlights.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                        {item.keyHighlights.map((hl, i) => (
                          <div key={i} className="flex items-start gap-2 text-xs text-slate-700">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                            <span>{hl}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="pt-4 border-t border-slate-100 flex items-center justify-end">
                      <QuoteNowButton itemName={item.name} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {afterProductsSlot}
        </div>
      </section>
    </div>
  );
};
