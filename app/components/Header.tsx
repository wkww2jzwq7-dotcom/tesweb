import { AccentButton } from "../components/AccentButton";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Preise", href: "/pricing" },
  { label: "Services", href: "/services" },
  { label: "Showcase", href: "/showcase" },
  { label: "Features", href: "/features" },
  { label: "Kontakt", href: "/contact" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-10">
        <a href="/" className="text-lg font-semibold tracking-tight text-slate-100">
          DrxmsyCreates
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} className="text-sm text-slate-300 transition hover:text-amber-300">
              {item.label}
            </a>
          ))}
        </nav>
        <AccentButton href="/contact" className="hidden md:inline-flex">
          Kontakt
        </AccentButton>
      </div>
    </header>
  );
}
