const peninsularStates = [
  "Kuala Lumpur",
  "Selangor",
  "Penang",
  "Johor",
  "Perak",
  "Negeri Sembilan",
  "Malacca",
  "Kedah",
  "Pahang",
  "Terengganu",
  "Kelantan",
  "Perlis",
];

const eastMalaysia = ["Kuching, Sarawak", "Kota Kinabalu, Sabah"];

export default function ServiceArea() {
  return (
    <section id="coverage" className="bg-slate-50">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-12 max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Coverage Area
          </h2>
          <p className="mt-3 text-lg text-slate-600">
            We serve commercial kitchens nationwide across Malaysia,
            including East Malaysia.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h3 className="text-lg font-semibold text-slate-900">
              Peninsular Malaysia
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {peninsularStates.map((state) => (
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
              East Malaysia
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {eastMalaysia.map((city) => (
                <span
                  key={city}
                  className="rounded-full bg-sky-50 px-3 py-1 text-sm font-medium text-sky-800"
                >
                  {city}
                </span>
              ))}
            </div>
            <p className="mt-4 text-sm text-slate-500">
              Currently servicing Kuching and Kota Kinabalu, with coverage
              expanding across East Malaysia.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
