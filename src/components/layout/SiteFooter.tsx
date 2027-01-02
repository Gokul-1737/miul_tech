import Link from "next/link";
import { BrandWordmark } from "@/components/ui/BrandWordmark";
import { CONTACT_EMAIL } from "@/lib/contact";

export function SiteFooter() {
  return (
    <footer className="border-t border-[#E5E7EB] bg-[#F8FAFC]">
      <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <Link
              href="/"
              aria-label="miul home"
              className="inline-flex items-center"
            >
              <BrandWordmark size="sm" />
            </Link>
            <p className="text-sm leading-relaxed text-[#64748B] text-pretty">
              An independent, content-focused directory covering AI platforms, practical prompts, open-source repositories, and online PDF utilities.
            </p>
            <p className="text-xs text-[#64748B]">
              Informational resource only. We do not develop or operate external tools listed here.
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#111827]">
              Explore
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-[#64748B]">
              <li>
                <Link href="/ai-tools" className="inline-block py-1 hover:text-[#111827] transition-colors">
                  AI Tools
                </Link>
              </li>
              <li>
                <Link href="/prompts" className="inline-block py-1 hover:text-[#111827] transition-colors">
                  Prompts
                </Link>
              </li>
              <li>
                <Link href="/github" className="inline-block py-1 hover:text-[#111827] transition-colors">
                  GitHub
                </Link>
              </li>
              <li>
                <Link href="/documents" className="inline-block py-1 hover:text-[#111827] transition-colors">
                  Documents
                </Link>
              </li>
              <li>
                <Link href="/guides" className="inline-block py-1 hover:text-[#111827] transition-colors">
                  Guides
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#111827]">
              Company
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-[#64748B]">
              <li>
                <Link href="/about" className="inline-block py-1 hover:text-[#111827] transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="inline-block py-1 hover:text-[#111827] transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-block py-1 font-mono text-xs text-[#64748B] hover:text-[#111827] transition-colors break-all"
                >
                  {CONTACT_EMAIL}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#111827]">
              Legal
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-[#64748B]">
              <li>
                <Link href="/privacy-policy" className="inline-block py-1 hover:text-[#111827] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="inline-block py-1 hover:text-[#111827] transition-colors">
                  Terms
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="inline-block py-1 hover:text-[#111827] transition-colors">
                  Disclaimer
                </Link>
              </li>
              <li>
                <Link href="/cookie-policy" className="inline-block py-1 hover:text-[#111827] transition-colors">
                  Cookie Information
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-[#E5E7EB] pt-6 text-xs text-[#64748B] sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2027 miul_tech. All rights reserved.</p>
          <p>
            Independent editorial directory. Verify current terms and licensing on official provider websites.
          </p>
        </div>
      </div>
    </footer>
  );
}
