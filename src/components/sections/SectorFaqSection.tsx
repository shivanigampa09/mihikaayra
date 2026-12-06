import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

export interface SectorFaqItem {
  question: string;
  paragraphs?: string[];
  intro?: string;
  bullets?: string[];
  closing?: string;
}

interface SectorFaqSectionProps {
  title: string;
  items: SectorFaqItem[];
}

export const SectorFaqSection: React.FC<SectorFaqSectionProps> = ({ title, items }) => {
  const [expanded, setExpanded] = useState(true);

  return (
    <section className="bg-white rounded-3xl border border-slate-200/90 shadow-md p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#0D3B66] text-[#D4AF37] flex items-center justify-center shrink-0">
            <HelpCircle className="w-5 h-5" />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold font-serif text-[#031322]">
            {title}
          </h2>
        </div>
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0D3B66] bg-slate-100 hover:bg-slate-200 px-3.5 py-2 rounded-xl transition-colors cursor-pointer"
        >
          {expanded ? (
            <>
              <span>Collapse FAQs</span>
              <ChevronUp className="w-4 h-4" />
            </>
          ) : (
            <>
              <span>Expand FAQs</span>
              <ChevronDown className="w-4 h-4" />
            </>
          )}
        </button>
      </div>

      {expanded && (
        <div className="space-y-5">
          {items.map((faq, idx) => (
            <article
              key={idx}
              className="bg-slate-50/80 rounded-2xl border border-slate-200/80 p-5 sm:p-6 space-y-3"
            >
              <h3 className="text-base sm:text-lg font-bold font-serif text-[#0D3B66]">
                {faq.question}
              </h3>

              {faq.paragraphs?.map((paragraph, pIdx) => (
                <p key={pIdx} className="text-sm text-slate-700 leading-relaxed">
                  {paragraph}
                </p>
              ))}

              {faq.intro && (
                <p className="text-sm text-slate-700 leading-relaxed font-medium">
                  {faq.intro}
                </p>
              )}

              {faq.bullets && (
                <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-1.5 pl-5 list-disc text-sm text-slate-700">
                  {faq.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="leading-relaxed">
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}

              {faq.closing && (
                <p className="text-sm text-slate-700 leading-relaxed pt-1">
                  {faq.closing}
                </p>
              )}
            </article>
          ))}
        </div>
      )}
    </section>
  );
};
