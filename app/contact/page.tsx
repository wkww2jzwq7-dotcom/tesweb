"use client";

import { motion } from "framer-motion";
import { AccentButton } from "../components/AccentButton";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { SectionHeading } from "../components/SectionHeading";

export default function Contact() {
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden bg-[#05060f] text-slate-100">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.14),transparent_22%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.14),transparent_20%)]" />
      <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-slate-950/95 to-transparent" />

      <Header />

      <main className="flex-1 mx-auto max-w-7xl px-6 pb-20 pt-8 sm:px-10">
        <section className="mt-20 rounded-[2rem] border border-white/10 bg-slate-950/75 p-8 shadow-[0_40px_120px_rgba(15,23,42,0.45)] sm:p-10">
          <div className="grid gap-10 lg:grid-cols-[1.25fr_0.85fr] lg:items-center">
            <div>
              <SectionHeading
                eyebrow="Kontakt"
                title="Lass uns dein nächstes Bot- oder Web-Projekt starten."
                description="Drxmsy begleitet dich mit individueller Beratung und einem klaren Entwicklungsprozess für Discord und FiveM."
              >
                <p className="mt-6 max-w-xl text-sm leading-7 text-slate-300">
                  Schreibe direkt über Discord, bespreche Anforderungen und erhalte ein schnelles Konzept. Perfekt für professionelle RP-Server, Community-Webseiten und automatisierte Systeme.
                </p>
              </SectionHeading>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="rounded-[2rem] border border-amber-400/10 bg-slate-900/90 p-8 shadow-[0_30px_80px_rgba(15,23,42,0.28)]"
            >
              <div className="mb-8 rounded-3xl border border-white/10 bg-slate-950/95 p-6">
                <p className="text-xs uppercase tracking-[0.32em] text-amber-300/80">Discord Kontakt</p>
                <h3 className="mt-4 text-2xl font-semibold text-slate-100">Drxmsy</h3>
                <p className="mt-2 text-sm leading-7 text-slate-300">Schnelle Antwort bei Anfragen zu Bots, FiveM-Webseiten und Custom APIs.</p>
              </div>
              <div className="space-y-4">
                <div className="rounded-3xl border border-white/10 bg-slate-950/95 p-5">
                  <p className="text-sm uppercase tracking-[0.26em] text-slate-400">Discord Name</p>
                  <p className="mt-3 text-base font-medium text-slate-100">Drxmsy</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-slate-950/95 p-5">
                  <p className="text-sm uppercase tracking-[0.26em] text-slate-400">Email</p>
                  <a href="mailto:drxmsy.design@proton.me" className="mt-3 text-base font-medium text-amber-300 hover:text-amber-200 transition">
                    drxmsy.design@proton.me
                  </a>
                </div>
                <AccentButton href="/">Direkt jetzt schreiben</AccentButton>
                <p className="text-xs leading-6 text-slate-500">
                  Oder scrolle weiter und entdecke, welche Leistungen bereits vorbereitet wurden.
                </p>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
