"use client";

import { FAQItem } from "@/components/ui/FaqItem";
import { useFaqLogic } from "@/hooks/PageHome/useFaqLogic";
import type { FaqItem as FaqItemType } from "@/types";

interface FaqListProps {
  items: readonly FaqItemType[];
}

export function FaqList({ items }: FaqListProps) {
  const { toggle, isOpen } = useFaqLogic();

  return (
    <div className="border-t border-line">
      {items.map((item) => (
        <FAQItem
          key={item.id}
          id={item.id}
          question={item.question}
          answer={item.answer}
          isOpen={isOpen(item.id)}
          onToggle={() => toggle(item.id)}
        />
      ))}
    </div>
  );
}
