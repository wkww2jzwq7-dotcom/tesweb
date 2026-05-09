"use client";

import { AccentButton } from "../../components/AccentButton";
import { Header } from "../../components/Header";
import { Footer } from "../../components/Footer";
import { SectionHeading } from "../../components/SectionHeading";

const pricingItems = [
  {
    title: "Discord Bots",
    price: "Ab 5 €",
    description: "Individuelle Bot-Projekte mit Automatisierung, Moderation und Community-Funktionen.",
    accent: "Bots & Automationen",
    icon: "🤖",
  },
  {
    title: "FiveM Webseiten",
    price: "Ab 10 €",
    description: "Moderne Server-Webseiten, Bewerbungsseiten und Community-Interfaces.",
    accent: "Webentwicklung",
    icon: "🌐",
  },
  {
    title: "Bot Hosting",
    price: "Ab 3,99 €",
    description: "Zuverlässiges Hosting für Discord Bots mit 24/7-Verfügbarkeit und schnellem Support.",
    accent: "Infrastructure",
    icon: "☁️",
  },
];

export default function Pricing() {
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden bg-[#05060f] text-slate-100">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.14),transparent_22%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.14),transparent_20%)]" />
      <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-slate-950/95 to-transparent" />

      <Header />

      <main className="flex-1 mx-auto max-w-7xl px-6 pb-20 pt-8 sm:px-10">
        <section className="mt-20">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Preise"
              title="Transparente Einstiegspreise für Bots, Webseiten und Hosting."
              description="Finde schnelle Orientierung mit klaren Startpreisen. Damit weißt du sofort, ab welchem Budget dein Projekt starten kann."
            />
            <AccentButton href="/contact" className="self-start">
              Preis anfragen
            </AccentButton>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {pricingItems.map((item) => (
              <div
                key={item.title}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/70 p-6 shadow-[0_20px_80px_rgba(15,23,42,0.35)] transition hover:-translate-y-1 hover:border-amber-400/30 hover:bg-slate-900/90"
              >
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-slate-800/80 text-xl text-amber-300 shadow-[0_20px_60px_rgba(251,191,36,0.12)]">
                  {item.icon}
                </div>
                <div className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-amber-300/90">
                  {item.accent}
                </div>
                <h3 className="text-xl font-semibold text-slate-100">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{item.description}</p>
                <div className="mt-6 flex items-center justify-between rounded-2xl bg-slate-950/80 px-4 py-3 text-sm font-semibold text-slate-100">
                  <span>Startet bei</span>
                  <span className="text-amber-300">{item.price}</span>
                </div>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/80 to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
              </div>
            ))}
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-slate-950/75 p-6 text-slate-300">
              <p className="text-sm uppercase tracking-[0.24em] text-amber-300/90">Vertrau auf klare Preise</p>
              <p className="mt-4 text-base leading-7 text-slate-300">
                Jedes Angebot beginnt transparent. Keine versteckten Kosten, damit dein Projekt von Anfang an planbar bleibt.
              </p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-slate-950/75 p-6 text-slate-300">
              <p className="text-sm uppercase tracking-[0.24em] text-amber-300/90">Schnelle Umsetzung</p>
              <p className="mt-4 text-base leading-7 text-slate-300">
                Kostenbewusste Lösungen für Gaming- und Community-Projekte – pünktlich, stabil und mit Blick auf Design.
              </p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-slate-950/75 p-6 text-slate-300">
              <p className="text-sm uppercase tracking-[0.24em] text-amber-300/90">Direkter Kontakt</p>
              <p className="mt-4 text-base leading-7 text-slate-300">
                Frag jetzt dein Projekt an und erhalte ein Angebot mit persönlicher Beratung und transparenten Startpreisen.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
