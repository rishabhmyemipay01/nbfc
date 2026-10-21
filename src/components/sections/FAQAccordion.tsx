import { ChevronDown } from 'lucide-react';
import { useId, useState } from 'react';
import type { FAQItem } from '@/types';

interface FAQAccordionProps {
  items: FAQItem[];
}

/** Disclosure-pattern accordion: each header is a native button, so Tab/Enter/Space work. */
export default function FAQAccordion({ items }: FAQAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(null);
  const baseId = useId();

  return (
    <div className="divide-y divide-black/10 border-y border-black/10">
      {items.map((item) => {
        const open = openId === item.id;
        const panelId = `${baseId}-${item.id}-panel`;
        const buttonId = `${baseId}-${item.id}-button`;
        return (
          <div key={item.id}>
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenId(open ? null : item.id)}
                className="flex w-full items-center justify-between gap-6 py-5 text-left font-heading text-lg font-bold text-navy hover:text-brand"
              >
                {item.question}
                <ChevronDown
                  className={`size-5 shrink-0 text-brand transition-transform ${open ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!open}>
              <p className="pb-6 leading-relaxed text-muted">{item.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
