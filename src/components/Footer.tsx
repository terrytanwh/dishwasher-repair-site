import { siteConfig } from "@/lib/site-config";
import type { Dictionary } from "@/lib/dictionaries";

export default function Footer({ dict }: { dict: Dictionary }) {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-slate-500 sm:flex-row">
        <p>
          &copy; {new Date().getFullYear()} {siteConfig.businessName}. {dict.footer.rights}
        </p>
        <div className="flex gap-4">
          <a href={siteConfig.phoneHref} className="hover:text-slate-800">
            {siteConfig.phoneDisplay}
          </a>
          <a
            href={siteConfig.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-slate-800"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </footer>
  );
}
