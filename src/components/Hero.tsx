import { siteConfig } from "@/lib/site-config";
import type { Dictionary } from "@/lib/dictionaries";
import DishwasherIllustration from "@/components/DishwasherIllustration";

export default function Hero({ dict }: { dict: Dictionary }) {
  return (
    <section id="top" className="bg-slate-900">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-2 md:items-center md:py-28">
        <div>
          <p className="mb-4 inline-block rounded-full bg-sky-800/60 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-sky-200">
            {dict.hero.badge}
          </p>
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
            {dict.hero.title}
          </h1>
          <p className="mt-5 max-w-xl text-lg text-slate-300">
            {dict.hero.subtitle}
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href={siteConfig.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-green-600 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-green-700"
            >
              {dict.hero.whatsapp}
            </a>
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-500 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-slate-800"
            >
              {dict.hero.call} {siteConfig.phoneDisplay}
            </a>
          </div>
          <ul className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {dict.hero.bullets.map((item) => (
              <li key={item} className="flex items-start gap-3 text-slate-200">
                <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-sky-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center justify-center rounded-2xl border border-slate-700 bg-slate-800/60 p-6">
          <DishwasherIllustration className="w-full max-w-xs" />
        </div>
      </div>
    </section>
  );
}
