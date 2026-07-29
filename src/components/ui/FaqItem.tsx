'use client'

import { memo } from 'react'
import { Icon } from "@/scripts/Icon";

interface FAQItemProps {
  id: string
  question: string
  answer: string
  isOpen: boolean
  onToggle: () => void
}

function FAQItemComponent({ id, question, answer, isOpen, onToggle }: FAQItemProps) {

  return (
    <div className="border-b border-line">
      <button
        type="button"
        id={`${id}-trigger`}
        aria-expanded={isOpen}
        aria-controls={`${id}-painel`}
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-6 py-5 text-left hover:text-ink2 transition-colors cursor-pointer"
      >
        <span className="TypographyH4 pr-4">{question}</span>
        <Icon
          name="iconArrow2Down"
          className={`shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''
            }`}
        />
      </button>

      <div
        id={`${id}-painel`}
        role="region"
        aria-labelledby={`${id}-trigger`}
        hidden={!isOpen}
        className={`overflow-hidden transition-opacity duration-200 ease-out ${
          isOpen ? 'opacity-100 pb-6' : 'opacity-0 h-0'
        }`}
      >
        <p className="TypographyBody max-w-prose">{answer}</p>
      </div>
    </div>
  )
}

export const FAQItem = memo(FAQItemComponent)
