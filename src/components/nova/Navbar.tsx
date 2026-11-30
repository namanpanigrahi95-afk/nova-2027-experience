import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { SECTIONS } from "./sections";

export function Logo() {
  return (
    <a href="#home" className="flex items-center gap-2 font-display text-lg font-black tracking-widest">
      <span className="grid size-9 place-items-center rounded-lg bg-gradient-brand text-primary-foreground shadow-glow">N</span>
      <span className="text-gradient-silver">NOVA</span><span className="text-accent">2027</span>
    </a>
  );
}

export function Navbar() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    SECTIONS.forEach((s) => { const el = document.getElementById(s.id); if (el) obs.observe(el); });
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { obs.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, []);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    history.replaceState(null, "", `#${id}`);
  };

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 glass ${scrolled ? "border-border shadow-glow/0" : "border-transparent"}`}>
      <nav className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 py-4" aria-label="Main">
        <Logo />
        <ul className="hidden items-center gap-1 lg:flex">
          {SECTIONS.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} onClick={go(s.id)} aria-current={active === s.id ? "true" : undefined}
                className={`relative rounded-full px-4 py-2 text-sm transition-colors ${active === s.id ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
                {s.label}
                <span className={`absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-gradient-brand transition-all duration-300 ${active === s.id ? "opacity-100 shadow-glow" : "scale-x-0 opacity-0"}`} />
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <a href="#rsvp" onClick={go("rsvp")} className="hidden rounded-full bg-gradient-brand px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow transition hover:brightness-110 sm:inline-flex">Register Now</a>
          <button className="rounded-lg border border-border p-2 lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>
      <div className={`overflow-hidden transition-all duration-300 lg:hidden ${open ? "max-h-[28rem]" : "max-h-0"}`}>
        <ul className="space-y-1 px-6 pb-6">
          {SECTIONS.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} onClick={go(s.id)} className={`block rounded-xl px-4 py-3 ${active === s.id ? "bg-primary/15 text-foreground" : "text-muted-foreground"}`}>{s.label}</a>
            </li>
          ))}
          <li><a href="#rsvp" onClick={go("rsvp")} className="mt-2 block rounded-xl bg-gradient-brand px-4 py-3 text-center font-semibold text-primary-foreground">Register Now</a></li>
        </ul>
      </div>
    </header>
  );
}
