import { siteConfig } from "@/lib/site-config";

export default function Contact() {
  return (
    <section id="contact" className="bg-slate-900">
      <div className="mx-auto max-w-6xl px-6 py-20 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Need Your Dishwasher Repaired?
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-lg text-slate-300">
          Reach out by phone or WhatsApp for a fast response, nationwide
          across Malaysia.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={siteConfig.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-green-600 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-green-700 sm:w-auto"
          >
            WhatsApp: {siteConfig.whatsappDisplay}
          </a>
          <a
            href={siteConfig.phoneHref}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-500 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-slate-800 sm:w-auto"
          >
            Call: {siteConfig.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
