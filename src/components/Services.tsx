import type { Dictionary } from "@/lib/dictionaries";

export default function Services({ dict }: { dict: Dictionary }) {
  return (
    <section id="services" className="mx-auto max-w-6xl px-6 py-20">
      <div className="mb-12 max-w-2xl">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          {dict.services.heading}
        </h2>
        <p className="mt-3 text-lg text-slate-600">
          {dict.services.subheading}
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {dict.services.items.map((service) => (
          <div
            key={service.title}
            className="rounded-xl border border-slate-200 p-6 transition-shadow hover:shadow-md"
          >
            <h3 className="text-lg font-semibold text-slate-900">
              {service.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {service.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
