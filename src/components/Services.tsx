const services = [
  {
    title: "Breakdown Repair",
    description:
      "Rapid diagnosis and repair for commercial dishwashers that have broken down, minimizing downtime in your kitchen.",
  },
  {
    title: "Preventive Maintenance",
    description:
      "Scheduled servicing plans to catch issues early, extend equipment life, and avoid costly emergency call-outs.",
  },
  {
    title: "Installation & Commissioning",
    description:
      "Professional installation and commissioning of new commercial dishwashing equipment, done right the first time.",
  },
  {
    title: "Spare Parts Sourcing",
    description:
      "Access to genuine and compatible spare parts for major commercial dishwasher brands used across Malaysia.",
  },
  {
    title: "Descaling & Deep Cleaning",
    description:
      "Descaling and deep cleaning services to keep wash performance high and meet hygiene standards.",
  },
  {
    title: "Maintenance Contracts",
    description:
      "Ongoing service agreements for restaurants, hotels, and central kitchens that need dependable, priority support.",
  },
];

export default function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-6 py-20">
      <div className="mb-12 max-w-2xl">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Our Services
        </h2>
        <p className="mt-3 text-lg text-slate-600">
          Full lifecycle support for commercial dishwashing equipment, from
          installation to breakdown repair.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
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
