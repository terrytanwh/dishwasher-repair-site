import Link from "next/link";
import type { Locale } from "@/lib/dictionaries";

export default function LanguageSwitcher({ locale }: { locale: Locale }) {
  const options: { code: Locale; label: string }[] = [
    { code: "en", label: "EN" },
    { code: "zh", label: "中文" },
  ];

  return (
    <div className="flex items-center gap-1 rounded-full border border-slate-200 p-1 text-xs font-semibold">
      {options.map((option) => (
        <Link
          key={option.code}
          href={`/${option.code}`}
          className={`rounded-full px-3 py-1 transition-colors ${
            locale === option.code
              ? "bg-slate-900 text-white"
              : "text-slate-500 hover:text-slate-900"
          }`}
        >
          {option.label}
        </Link>
      ))}
    </div>
  );
}
