import type { Dictionary } from "@/lib/dictionaries";
import {
  UndercounterIcon,
  HoodTypeIcon,
  ConveyorIcon,
} from "@/components/EquipmentIcons";

const icons = [UndercounterIcon, HoodTypeIcon, ConveyorIcon];

export default function Equipment({ dict }: { dict: Dictionary }) {
  return (
    <section className="bg-slate-50">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-12 max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {dict.equipment.heading}
          </h2>
          <p className="mt-3 text-lg text-slate-600">
            {dict.equipment.subheading}
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-3">
          {dict.equipment.items.map((item, i) => {
            const Icon = icons[i];
            return (
              <div
                key={item.title}
                className="flex flex-col items-center rounded-xl border border-slate-200 bg-white p-6 text-center"
              >
                <Icon className="h-24 w-24" />
                <h3 className="mt-4 text-lg font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
