import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FaqItem } from '../types/cms';

export function FaqAccordion({ items }: { items: FaqItem[] | { q: string; a: string }[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-slate-800/80 border-y border-slate-800/80">
      {items.map((item, idx) => {
        const question = 'question' in item ? item.question : item.q;
        const answer = 'answer' in item ? item.answer : item.a;
        const isOpen = openIndex === idx;

        return (
          <div key={question} className="py-5">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex w-full items-center justify-between gap-6 text-left py-1 text-base font-medium text-[#F4F6FA] hover:text-[#60A5FA] transition-colors"
            >
              <span>{question}</span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-[#3B82F6]' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            <div
              className={`grid transition-all duration-200 ease-out ${
                isOpen ? 'grid-rows-[1fr] opacity-100 mt-3' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <p className="text-sm leading-relaxed text-slate-300 max-w-3xl">{answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
