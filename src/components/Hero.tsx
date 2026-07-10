import { siteConfig } from "@/lib/site-config";

export default function Hero() {
  return (
    <section id="top" className="bg-slate-900">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-2 md:items-center md:py-28">
        <div>
          <p className="mb-4 inline-block rounded-full bg-sky-800/60 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-sky-200">
            Nationwide Malaysia · Fast Response
          </p>
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
            Commercial Dishwasher Repair You Can Rely On
          </h1>
          <p className="mt-5 max-w-xl text-lg text-slate-300">
            {siteConfig.businessName} keeps restaurants, hotels, cafes and
            central kitchens running with fast, reliable repair and
            maintenance for commercial dishwashers — across Peninsular and
            East Malaysia.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href={siteConfig.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-green-600 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-green-700"
            >
              WhatsApp Us
            </a>
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-500 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-slate-800"
            >
              Call {siteConfig.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-700 bg-slate-800/60 p-8">
          <ul className="space-y-4 text-slate-200">
            {[
              "Breakdown & emergency repair",
              "Scheduled preventive maintenance",
              "Installation & commissioning",
              "Genuine spare parts sourcing",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-sky-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
