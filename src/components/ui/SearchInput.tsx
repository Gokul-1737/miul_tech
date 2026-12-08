"use client";

import { Search, X } from "lucide-react";

interface SearchInputProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  label: string;
  className?: string;
}

export function SearchInput({
  id,
  value,
  onChange,
  placeholder,
  label,
  className = "",
}: SearchInputProps) {
  return (
    <div className={`relative w-full ${className}`}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <Search
        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-[#64748B]"
        aria-hidden="true"
      />
      <input
        id={id}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete="off"
        className="w-full min-h-11 rounded-lg border border-[#E5E7EB] bg-white pl-10 pr-10 py-2.5 text-sm sm:text-[15px] text-[#111827] placeholder:text-[#64748B] transition-colors focus:border-[#2563EB] focus:outline-none"
      />
      {value.length > 0 && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="absolute right-1.5 top-1/2 -translate-y-1/2 inline-flex size-9 items-center justify-center rounded-md text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#111827] transition-colors"
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
