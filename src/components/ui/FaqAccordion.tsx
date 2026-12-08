import { Plus } from "lucide-react";
import type { FaqItem } from "@/types/directory";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  if (items.length === 0) return null;

  return (
    <div className="divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
      {items.map((item) => (
        <details key={item.question} className="group py-4">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-left text-sm sm:text-[15px] font-medium text-[#111827] marker:content-none">
            <span>{item.question}</span>
            <Plus
              className="size-4 shrink-0 text-[#64748B] transition-transform duration-150 group-open:rotate-45"
              aria-hidden="true"
            />
          </summary>
          <p className="pt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#64748B] text-pretty">
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
