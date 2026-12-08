import { Info } from "lucide-react";

interface SampleDataNoticeProps {
  context?: string;
}

export function SampleDataNotice({
  context = "Directory entries currently use curated sample data for preview and editorial review until live verification feeds are connected.",
}: SampleDataNoticeProps) {
  return (
    <div
      role="note"
      className="flex items-start gap-2.5 rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed text-[#64748B]"
    >
      <Info className="mt-0.5 size-4 shrink-0 text-[#2563EB]" aria-hidden="true" />
      <p className="text-pretty">
        <span className="font-medium text-[#111827]">Sample Directory Data:</span>{" "}
        {context}
      </p>
    </div>
  );
}
