import type { Dictionary } from "@/lib/dictionaries";

export default function WhyUs({ dict }: { dict: Dictionary }) {
  return (
    <section id="why-us" className="mx-auto max-w-6xl px-6 py-20">
      <div className="mb-12 max-w-2xl">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          {dict.whyUs.heading}
        </h2>
      </div>

      <div className="grid gap-8 sm:grid-cols-2">
        {dict.whyUs.items.map((reason) => (
          <div key={reason.title} className="flex gap-4">
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-sky-700 text-sm font-bold text-white">
              {reason.title.charAt(0)}
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-900">
                {reason.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                {reason.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
