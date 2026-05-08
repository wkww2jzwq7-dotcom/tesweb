"use client";

import { AccentButton } from "../components/AccentButton";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { InfoCard } from "../components/InfoCard";
import { SectionHeading } from "../components/SectionHeading";

const services = [
  {
    title: "Discord Bots",
    description: "Individuelle Bots mit Automatisierung, Rollen, Moderation, Economy und Community-Funktionen.",
    accent: "Bots & Automationen",
    icon: "🤖",
  },
  {
    title: "FiveM Webseiten",
    description: "Professionelle Webseiten für Server, Bewerbungen, VIP-Bereiche und Community-Präsentation.",
    accent: "Webentwicklung",
    icon: "🌐",
  },
  {
    title: "Bot Hosting",
    description: "Zuverlässiges Hosting für deine Discord Bots mit 24/7 Verfügbarkeit und schnellem Support.",
    accent: "Infrastructure",
    icon: "☁️",
  },
];

export default function Services() {
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden bg-[#05060f] text-slate-100">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.14),transparent_22%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.14),transparent_20%)]" />
      <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-slate-950/95 to-transparent" />

      <Header />

      <main className="flex-1 mx-auto max-w-7xl px-6 pb-20 pt-8 sm:px-10">
        <section className="mt-20">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Leistungen"
              title="Discord Bots und FiveM Webseiten – professionell entwickelt."
              description="Hochwertige Lösungen aus einer Hand: Custom Bots mit voller Automatisierung und moderne Webseiten für Gaming-Server."
            />
            <AccentButton href="/contact" className="self-start">
              Offerte anfragen
            </AccentButton>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => (
              <InfoCard key={service.title} {...service} />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
