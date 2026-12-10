import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Layers } from 'lucide-react';

export interface ExportCategoryGroup {
  title: string;
  items: string[];
}

interface SectorExportRangeSectionProps {
  title: string;
  subtitle?: string;
  groups: ExportCategoryGroup[];
}

/**
 * Displays a structured multi-column directory of export categories and product lines
 * supported within a given industry sector page.
 */
export const SectorExportRangeSection: React.FC<SectorExportRangeSectionProps> = ({
  title,
  subtitle,
  groups,
}) => {
  const [expanded, setExpanded] = useState(true);

  return (
    <section className="bg-white rounded-3xl border border-slate-200/90 shadow-md p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#0D3B66] text-[#D4AF37] flex items-center justify-center shrink-0">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold font-serif text-[#031322]">
              {title}
            </h2>
            {subtitle && (
              <p className="text-xs text-slate-500 font-medium mt-0.5">{subtitle}</p>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0D3B66] bg-slate-100 hover:bg-slate-200 px-3.5 py-2 rounded-xl transition-colors cursor-pointer"
        >
          {expanded ? (
            <>
              <span>Collapse Categories</span>
              <ChevronUp className="w-4 h-4" />
            </>
          ) : (
            <>
              <span>Expand Categories</span>
              <ChevronDown className="w-4 h-4" />
            </>
          )}
        </button>
      </div>

      {expanded && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {groups.map((group, idx) => (
            <article
              key={group.title}
              className="bg-slate-50/80 rounded-2xl border border-slate-200/80 p-5 space-y-3 hover:border-[#0D3B66]/35 hover:shadow-sm transition-all"
            >
              <div className="flex items-start gap-2.5 border-b border-slate-200/80 pb-2.5">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-lg bg-[#0D3B66] text-[#D4AF37] text-xs font-bold shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <h3 className="text-sm sm:text-base font-bold font-serif text-[#031322] leading-snug">
                  {group.title}
                </h3>
              </div>

              <ul className="space-y-1.5 pl-1">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs sm:text-[13px] text-slate-700 leading-relaxed"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0077B6] shrink-0 mt-1.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};
