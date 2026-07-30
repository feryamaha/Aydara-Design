'use client'

import clsx from 'clsx'
import ReactMarkdown from 'react-markdown'

import type { MarkdownContentProps } from '@/types/components/markdown-content.types'

export function MarkdownContent({ content, className = '' }: MarkdownContentProps) {
  return (
    <div className={clsx('font-inter text-sm font-normal text-neutral-700 line-height-140 pb-32', className)}>
      <ReactMarkdown
        components={{
          p: ({ children }) => (
            <p className="mb-4 last:mb-0">{children}</p>
          ),
          ol: ({ children }) => (
            <ol className="mb-4 list-decimal space-y-3 pl-5 last:mb-0">{children}</ol>
          ),
          ul: ({ children }) => (
            <ul className="mb-4 list-disc space-y-3 pl-5 last:mb-0">{children}</ul>
          ),
          li: ({ children }) => (
            <li className="pl-1">{children}</li>
          ),
          strong: ({ children }) => (
            <strong className="font-semibold text-neutral-900">{children}</strong>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  )
}
