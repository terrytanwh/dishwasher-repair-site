import type { Dictionary } from "@/lib/dictionaries";

export default function ServiceArea({ dict }: { dict: Dictionary }) {
  return (
    <section id="coverage" className="bg-slate-50">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-12 max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {dict.coverage.heading}
          </h2>
          <p className="mt-3 text-lg text-slate-600">
            {dict.coverage.subheading}
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h3 className="text-lg font-semibold text-slate-900">
              {dict.coverage.peninsularTitle}
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {dict.coverage.peninsularStates.map((state) => (
                <span
                  key={state}
                  className="rounded-full bg-sky-50 px-3 py-1 text-sm font-medium text-sky-800"
                >
                  {state}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h3 className="text-lg font-semibold text-slate-900">
              {dict.coverage.eastTitle}
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {dict.coverage.eastCities.map((city) => (
                <span
                  key={city}
                  className="rounded-full bg-sky-50 px-3 py-1 text-sm font-medium text-sky-800"
                >
                  {city}
                </span>
              ))}
            </div>
            <p className="mt-4 text-sm text-slate-500">{dict.coverage.eastNote}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
