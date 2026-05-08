"use client";

import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { InfoCard } from "../components/InfoCard";
import { SectionHeading } from "../components/SectionHeading";

const showcase = [
  {
    title: "Premium RP Dashboard",
    description: "Moderne Projektseite für Server-Management und VIP-Mitglieder im hochwertigen Neon-Look.",
    accent: "Projektplatzhalter",
    icon: "📁",
  },
  {
    title: "Bot Control Panel",
    description: "Dashboard mit Statistiken, Struktur und schnellen Admin-Tools für Discord-Server.",
    accent: "Design & UX",
    icon: "📊",
  },
  {
    title: "Whitelist-Flow",
    description: "Nahtlose Bewerbungsstrecke mit intuitiver Logik, Status-Updates und Prüfungsmodul.",
    accent: "System Demo",
    icon: "✅",
  },
];

export default function Showcase() {
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden bg-[#05060f] text-slate-100">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.14),transparent_22%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.14),transparent_20%)]" />
      <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-slate-950/95 to-transparent" />

      <Header />

      <main className="flex-1 mx-auto max-w-7xl px-6 pb-20 pt-8 sm:px-10">
        <section className="mt-20">
          <SectionHeading
            eyebrow="Showcase"
            title="Beispiele für moderne Interfaces und starke Systeme."
            description="Platzhalter-Karten zeigen den Stil und die professionelle Ausrichtung für RP-Server und Community-Dashboards."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {showcase.map((project) => (
              <InfoCard key={project.title} {...project} />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
