import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Equipment from "@/components/Equipment";
import Services from "@/components/Services";
import ServiceArea from "@/components/ServiceArea";
import WhyUs from "@/components/WhyUs";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { locales, getDictionary, type Locale } from "@/lib/dictionaries";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) notFound();

  const typedLocale = locale as Locale;
  const dict = getDictionary(typedLocale);

  return (
    <div className="flex flex-1 flex-col">
      <Header dict={dict} locale={typedLocale} />
      <main className="flex-1">
        <Hero dict={dict} />
        <Equipment dict={dict} />
        <Services dict={dict} />
        <ServiceArea dict={dict} />
        <WhyUs dict={dict} />
        <Contact dict={dict} />
      </main>
      <Footer dict={dict} />
      <WhatsAppFloat />
    </div>
  );
}
