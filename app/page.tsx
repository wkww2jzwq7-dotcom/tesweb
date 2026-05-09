"use client";

import { motion } from "framer-motion";
import { AccentButton } from "./components/AccentButton";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden bg-[#05060f] text-slate-100">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.14),transparent_22%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.14),transparent_20%)]" />
      <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-slate-950/95 to-transparent" />

      <Header />

      <main className="flex-1 mx-auto max-w-7xl px-6 pb-20 pt-8 sm:px-10">
        <section id="home" className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/10 px-6 py-16 shadow-[0_40px_120px_rgba(15,23,42,0.45)] sm:px-10 lg:px-14">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(79,70,229,0.18),transparent_18%),radial-gradient(circle_at_bottom_right,_rgba(245,158,11,0.12),transparent_20%),linear-gradient(180deg,rgba(15,23,42,0.9),rgba(15,23,42,0.75))]" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.06),transparent_22%)] opacity-90 mix-blend-screen" />
          <div className="absolute inset-0 bg-black/30" />
          <div className="absolute -right-16 top-4 h-72 w-72 rounded-full bg-amber-400/10 blur-3xl" />
          <div className="absolute -left-16 bottom-10 h-72 w-72 rounded-full bg-violet-500/10 blur-3xl" />
          <div className="relative grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-center">
            <div className="max-w-2xl">
              <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mb-4 inline-flex rounded-full border border-amber-400/20 bg-slate-900/70 px-4 py-2 text-xs uppercase tracking-[0.32em] text-amber-300/90">
                High-End Development
              </motion.span>
              <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="mb-6 max-w-xl text-4xl font-semibold leading-tight tracking-tight text-slate-100 sm:text-5xl lg:text-6xl">
                Discord Bots & FiveM Web Development
              </motion.h1>
              <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, delay: 0.1 }} className="max-w-xl text-lg leading-8 text-slate-300 sm:text-xl">
                Moderne Systeme für RP-Server & Communities
              </motion.p>
              <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
                <AccentButton href="/contact">Jetzt Discord schreiben</AccentButton>
                <a href="/services" className="inline-flex items-center rounded-full border border-amber-400/20 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-amber-300/40 hover:bg-white/10">
                  Leistungen entdecken
                </a>
              </motion.div>
            </div>
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.15 }} className="relative rounded-[2rem] border border-amber-400/10 bg-slate-900/70 p-8 shadow-[0_32px_120px_rgba(15,23,42,0.32)] backdrop-blur-xl">
              <div className="absolute inset-x-8 top-8 h-32 rounded-[1.75rem] bg-gradient-to-br from-amber-400/15 via-transparent to-violet-500/10 blur-3xl" />
              <div className="relative space-y-6">
                <div className="rounded-3xl border border-slate-800/80 bg-slate-950/95 p-6">
                  <p className="text-sm uppercase tracking-[0.26em] text-amber-300/80">Was du bekommst</p>
                  <h3 className="mt-4 text-2xl font-semibold text-slate-100">Premium Web-Lösungen</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-300">
                    Klar strukturierte Projekte, schnelle Iteration und ein dunkles Neon-Design mit hoher Detailtiefe.
                  </p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl border border-white/10 bg-slate-900/85 p-5">
                    <p className="text-sm uppercase tracking-[0.24em] text-amber-300/80">Uptime</p>
                    <p className="mt-4 text-3xl font-semibold text-slate-100">24/7</p>
                  </div>
                  <div className="rounded-3xl border border-white/10 bg-slate-900/85 p-5">
                    <p className="text-sm uppercase tracking-[0.24em] text-amber-300/80">Launch</p>
                    <p className="mt-4 text-3xl font-semibold text-slate-100">Ready</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
