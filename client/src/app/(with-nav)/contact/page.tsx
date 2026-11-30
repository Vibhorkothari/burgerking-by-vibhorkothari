import { getSiteConfig } from "@/config";
import ContactForm from "@/components/ContactForm";
import PageHeader from "@/components/PageHeader";

export default function ContactPage() {
  const { brand } = getSiteConfig();

  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-10 px-5 py-6 sm:px-8">
      <PageHeader
        kicker={brand.navLogoLine2}
        title="Say hello"
        lede="Catering, a private table, or a note about the last smash. It lands with the kitchen."
      />

      <div className="grid items-stretch gap-6 md:grid-cols-[0.85fr_1.15fr]">
        <aside className="flex flex-col justify-between gap-8 rounded-[1.75rem] bg-red p-7 text-beige shadow-[0_16px_40px_rgba(153,27,27,0.18)] md:p-8">
          <div className="space-y-3">
            <p className="font-modak text-3xl uppercase leading-none">The counter</p>
            <p className="font-mouse-memoirs text-xl leading-snug text-beige/90">
              {brand.name} reads every note. Tell us the city, the hour, and how hungry the table is.
            </p>
          </div>
          <ul className="space-y-2 font-mouse-memoirs text-lg uppercase tracking-[0.12em] text-mustard">
            <li>Catering</li>
            <li>Menu questions</li>
            <li>A hello from the line</li>
          </ul>
        </aside>
        <div className="rounded-[1.75rem] border border-black/10 bg-white p-6 shadow-[0_12px_32px_rgba(66,32,6,0.06)] md:p-8">
          <ContactForm />
        </div>
      </div>
    </main>
  );
}
