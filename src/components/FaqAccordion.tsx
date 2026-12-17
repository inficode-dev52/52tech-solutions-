import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FaqItem } from '../types/cms';

export function FaqAccordion({ items }: { items: FaqItem[] | { q: string; a: string }[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-slate-200 border-y border-slate-200">
      {items.map((item, idx) => {
        const question = 'question' in item ? item.question : item.q;
        const answer = 'answer' in item ? item.answer : item.a;
        const isOpen = openIndex === idx;

        return (
          <div
            key={question}
            className={`py-5 transition-colors duration-200 ${
              isOpen ? 'bg-slate-50/60 px-3 -mx-3 rounded-lg' : ''
            }`}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="group flex w-full items-center justify-between gap-6 text-left py-1 text-base font-medium text-ink hover:text-brand transition-colors"
            >
              <span>{question}</span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-zinc-500 transition-transform duration-300 ease-out group-hover:text-accent ${
                  isOpen ? 'rotate-180 text-accent' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            <div
              className={`grid transition-[grid-template-rows,opacity,margin] duration-300 ease-out ${
                isOpen ? 'grid-rows-[1fr] opacity-100 mt-3' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <p className="text-sm leading-relaxed text-zinc-600 max-w-3xl">{answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
