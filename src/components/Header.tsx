import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="#top" className="flex flex-col leading-tight">
          <span className="text-lg font-bold tracking-tight text-slate-900">
            {siteConfig.businessName}
          </span>
          <span className="text-xs font-medium uppercase tracking-wide text-sky-700">
            {siteConfig.tagline}
          </span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
          <Link href="#services" className="hover:text-slate-900">
            Services
          </Link>
          <Link href="#coverage" className="hover:text-slate-900">
            Coverage Area
          </Link>
          <Link href="#why-us" className="hover:text-slate-900">
            Why Us
          </Link>
          <Link href="#contact" className="hover:text-slate-900">
            Contact
          </Link>
        </nav>

        <a
          href={siteConfig.phoneHref}
          className="hidden rounded-full bg-sky-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sky-800 sm:inline-block"
        >
          Call Now
        </a>
      </div>
    </header>
  );
}
