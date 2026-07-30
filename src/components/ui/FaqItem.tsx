'use client'

import { memo } from 'react'
import { Icon } from "@/scripts/Icon";

interface FAQItemProps {
  question: string
  answer: string
  isOpen: boolean
  onToggle: () => void
}

function FAQItemComponent({ question, answer, isOpen, onToggle }: FAQItemProps) {

  return (
    <div className="border-b border-stroke-100">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-4 text-left hover:text-accent-default transition-colors cursor-pointer"
      >
        <span className="font-medium pr-4">{question}</span>
        <Icon
          name="iconArrow2Down"
          className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''
            }`}
        />
      </button>

      <div
        className={`overflow-hidden transition-opacity duration-200 ease-out ${
          isOpen ? 'opacity-100 pb-4' : 'opacity-0 h-0'
        }`}
      >
        <p className="text-neutral-600">{answer}</p>
      </div>
    </div>
  )
}

export const FAQItem = memo(FAQItemComponent)
