interface AdSlotProps {
  slotId: string;
  label?: string;
  className?: string;
}

/**
 * Optional Google AdSense placement wrapper.
 * Renders nothing until NEXT_PUBLIC_ADSENSE_ENABLED="true" and a valid client ID are configured,
 * ensuring zero fake ad boxes or misleading UI before AdSense approval.
 */
export function AdSlot({ slotId, label = "Advertisement", className = "" }: AdSlotProps) {
  const isEnabled =
    process.env.NEXT_PUBLIC_ADSENSE_ENABLED === "true" &&
    Boolean(process.env.NEXT_PUBLIC_ADSENSE_CLIENT);

  if (!isEnabled) {
    return null;
  }

  return (
    <aside
      aria-label={label}
      data-ad-slot={slotId}
      className={`my-8 rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-4 ${className}`}
    >
      <p className="mb-2 text-[11px] font-medium uppercase tracking-wider text-[#64748B]">
        {label}
      </p>
      <ins
        className="adsbygoogle block min-h-[90px] w-full"
        data-ad-client={process.env.NEXT_PUBLIC_ADSENSE_CLIENT}
        data-ad-slot={slotId}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}
