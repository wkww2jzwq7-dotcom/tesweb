import { motion } from "framer-motion";

interface InfoCardProps {
  title: string;
  description: string;
  accent: string;
  icon: string;
  price?: string;
}

const cardMotion = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export function InfoCard({ title, description, accent, icon, price }: InfoCardProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      variants={cardMotion}
      className="group relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/70 p-6 shadow-[0_20px_80px_rgba(15,23,42,0.35)] transition hover:-translate-y-1 hover:border-amber-400/30 hover:bg-slate-900/90"
    >
      <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-slate-800/80 text-xl text-amber-300 shadow-[0_20px_60px_rgba(251,191,36,0.12)]">
        {icon}
      </div>
      <div className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-amber-300/90">
        {accent}
      </div>
      <h3 className="text-xl font-semibold text-slate-100">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-slate-300">{description}</p>
      {price ? (
        <div className="mt-6 flex items-center justify-between rounded-2xl bg-slate-950/80 px-4 py-3 text-sm font-semibold text-slate-100">
          <span>Startet bei</span>
          <span className="text-amber-300">{price}</span>
        </div>
      ) : null}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/80 to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
    </motion.div>
  );
}
