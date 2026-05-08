"use client";

import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { InfoCard } from "../components/InfoCard";
import { SectionHeading } from "../components/SectionHeading";

const features = [
  {
    title: "Schnelle Entwicklung",
    description: "Iterative Umsetzung mit klaren Meilensteinen – von der Idee zur lauffähigen Lösung.",
    accent: "Performance",
    icon: "⚡",
  },
  {
    title: "Saubere Programmierung",
    description: "TypeScript, modulare Architektur und wartbarer Code für zuverlässige Projekte.",
    accent: "Codequalität",
    icon: "🧠",
  },
  {
    title: "Responsive Design",
    description: "Pixelgenaue Mobile-Optimierung, die auf allen Geräten hochwertig wirkt.",
    accent: "Mobiloptimiert",
    icon: "📱",
  },
  {
    title: "Moderne Technologien",
    description: "Next.js, TailwindCSS, Framer Motion und individuelle API-Lösungen als Basis.",
    accent: "Tech Stack",
    icon: "🚀",
  },
];

export default function Features() {
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden bg-[#05060f] text-slate-100">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.14),transparent_22%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.14),transparent_20%)]" />
      <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-slate-950/95 to-transparent" />

      <Header />

      <main className="flex-1 mx-auto max-w-7xl px-6 pb-20 pt-8 sm:px-10">
        <section className="mt-20">
          <SectionHeading
            eyebrow="Features"
            title="Fokus auf Geschwindigkeit, Qualität und moderne User Experience."
            description="Jedes Projekt basiert auf klaren Standards: saubere Struktur, performante Umsetzung und responsives Design."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {features.map((feature) => (
              <InfoCard key={feature.title} {...feature} />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
