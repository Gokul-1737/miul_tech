"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, X } from "lucide-react";
import { BrandWordmark } from "@/components/ui/BrandWordmark";

const GlobalSearchDialog = dynamic(
  () =>
    import("@/components/directory/GlobalSearchDialog").then(
      (mod) => mod.GlobalSearchDialog,
    ),
  { ssr: false },
);

const NAV_ITEMS = [
  { label: "AI Tools", href: "/ai-tools" },
  { label: "Prompts", href: "/prompts" },
  { label: "GitHub", href: "/github" },
  { label: "Documents", href: "/documents" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [openMenuPath, setOpenMenuPath] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchMounted, setSearchMounted] = useState(false);
  const searchBtnRef = useRef<HTMLButtonElement>(null);

  const mobileMenuOpen = openMenuPath === pathname;

  useEffect(() => {
    function handleShortcut(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchMounted(true);
        setSearchOpen((prev) => !prev);
      }
      if (e.key === "Escape" && mobileMenuOpen) {
        setOpenMenuPath(null);
      }
    }

    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, [mobileMenuOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 h-[68px] border-b border-[#E5E7EB] bg-white">
        <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6">
          <Link
            href="/"
            aria-label="miul home"
            className="inline-flex min-h-11 items-center transition-opacity hover:opacity-85"
          >
            <BrandWordmark preload />
          </Link>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`inline-flex min-h-10 items-center gap-1.5 rounded-md px-3 text-sm font-medium transition-colors ${
                    active
                      ? "bg-[#F1F5F9] text-[#111827]"
                      : "text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#111827]"
                  }`}
                >
                  {active && (
                    <span
                      className="size-1.5 rounded-full bg-[#84CC16]"
                      aria-hidden="true"
                    />
                  )}
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              ref={searchBtnRef}
              type="button"
              onClick={() => {
                setSearchMounted(true);
                setSearchOpen(true);
              }}
              aria-keyshortcuts="Control+k Meta+k"
              className="inline-flex min-h-11 min-w-11 sm:min-w-0 items-center justify-center gap-2 rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] px-3 text-sm text-[#64748B] transition-colors hover:border-[#CBD5E1] hover:text-[#111827]"
            >
              <Search className="size-4" aria-hidden="true" />
              <span className="sr-only sm:not-sr-only sm:inline text-xs font-medium">
                Search
              </span>{" "}
              <span className="sr-only">directory</span>
              <kbd
                aria-hidden="true"
                className="hidden lg:inline-block rounded border border-[#E5E7EB] bg-white px-1.5 py-0.5 font-mono text-[10px] text-[#64748B]"
              >
                Ctrl K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() =>
                setOpenMenuPath((prev) => (prev === pathname ? null : pathname))
              }
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex size-11 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#111827] transition-colors hover:bg-[#F8FAFC] md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="size-5" aria-hidden="true" />
              ) : (
                <Menu className="size-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            id="mobile-navigation-drawer"
            aria-label="Mobile navigation"
            className="border-b border-[#E5E7EB] bg-white px-4 py-3 md:hidden"
          >
            <ul className="space-y-1">
              {NAV_ITEMS.map((item) => {
                const active =
                  pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setOpenMenuPath(null)}
                      className={`flex min-h-11 items-center justify-between rounded-lg px-3.5 text-sm font-medium transition-colors ${
                        active
                          ? "bg-[#F1F5F9] text-[#111827]"
                          : "text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#111827]"
                      }`}
                    >
                      <span>{item.label}</span>
                      {active && (
                        <span
                          className="size-2 rounded-full bg-[#84CC16]"
                          aria-hidden="true"
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
              <li className="pt-2 border-t border-[#E5E7EB]">
                <Link
                  href="/guides"
                  onClick={() => setOpenMenuPath(null)}
                  className="flex min-h-11 items-center rounded-lg px-3.5 text-sm font-medium text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#111827]"
                >
                  Guides
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  onClick={() => setOpenMenuPath(null)}
                  className="flex min-h-11 items-center rounded-lg px-3.5 text-sm font-medium text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#111827]"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  onClick={() => setOpenMenuPath(null)}
                  className="flex min-h-11 items-center rounded-lg px-3.5 text-sm font-medium text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#111827]"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </nav>
        )}
      </header>

      {searchMounted && (
        <GlobalSearchDialog
          open={searchOpen}
          onClose={() => setSearchOpen(false)}
          triggerRef={searchBtnRef}
        />
      )}
    </>
  );
}
