import { useState } from 'react';
import type { FaqItem } from '../types';
import { Icon } from './Icons';

interface FAQAccordionProps {
  items: FaqItem[];
  /** Id of the item open on first render. */
  defaultOpenId?: string;
}

/** Accessible FAQ accordion: one item open at a time, keyboard friendly. */
export function FAQAccordion({ items, defaultOpenId }: FAQAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId ?? items[0]?.id ?? null);

  const toggle = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <div className="faq">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const questionId = `faq-${item.id}-q`;
        const answerId = `faq-${item.id}-a`;
        return (
          <div className={`faq__item${isOpen ? ' is-open' : ''}`} key={item.id}>
            <h3 className="faq__heading">
              <button
                type="button"
                id={questionId}
                className="faq__question"
                aria-expanded={isOpen}
                aria-controls={answerId}
                onClick={() => toggle(item.id)}
              >
                <span className="faq__cat">{item.category}</span>
                <span className="faq__text">{item.question}</span>
                <Icon name="chevronDown" size={20} className="faq__chevron" />
              </button>
            </h3>
            <div
              id={answerId}
              className="faq__answer"
              role="region"
              aria-labelledby={questionId}
              aria-hidden={!isOpen}
            >
              <div className="faq__answer-inner">
                <p>{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
