import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X, ArrowRight, Phone } from "lucide-react";
import { NAV, COMPANY, telHref } from "@/lib/site-data";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  // Over the dark page heroes the header is transparent, so it needs light text.
  const solid = scrolled || open;
  const iconButton = `grid h-10 w-10 place-items-center rounded-md border ${
    solid ? "border-border text-foreground" : "border-white/30 text-white"
  }`;

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid ? "bg-background/85 backdrop-blur-md border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="container-x flex h-16 items-center justify-between md:h-20">
        <Link to="/" className="flex items-center gap-2.5 group">
          <span className="grid h-9 w-9 place-items-center bg-primary text-primary-foreground font-display text-lg leading-none">
            S
          </span>
          <span className="flex flex-col leading-tight">
            <span
              className={`font-display text-base uppercase tracking-wider transition-colors ${
                solid
                  ? "text-foreground"
                  : "bg-gradient-to-r from-amber-300 via-amber-400 to-amber-600 bg-clip-text text-transparent"
              }`}
            >
              {COMPANY.short}
            </span>
            <span
              className={`text-[10px] uppercase tracking-[0.22em] transition-colors ${
                solid ? "text-foreground" : "text-amber-100/90"
              }`}
            >
              Saw Mill · Est. {COMPANY.established}
            </span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: n.to === "/" }}
              className={`group text-xs font-semibold uppercase tracking-[0.18em] hover:text-amber-400 transition-colors duration-300 data-[status=active]:text-amber-400 relative py-1 after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:h-0.5 after:w-full after:bg-amber-400 after:origin-left after:scale-x-0 hover:after:scale-x-100 data-[status=active]:after:scale-x-100 after:transition-transform after:duration-300 ${solid ? "text-foreground" : "text-white"}`}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link to="/contact" className="btn-primary hidden md:inline-flex">
            Request Quote <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href={telHref}
            className={`${iconButton} md:hidden`}
            aria-label={`Call ${COMPANY.phone}`}
          >
            <Phone className="h-5 w-5" />
          </a>
          <button
            onClick={() => setOpen((o) => !o)}
            className={`${iconButton} lg:hidden`}
            aria-label="Menu"
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          className="lg:hidden border-t border-border bg-background animate-in fade-in slide-in-from-top-2 duration-200"
        >
          <div className="container-x py-6 flex flex-col gap-1">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                activeOptions={{ exact: n.to === "/" }}
                className="py-3 text-sm font-semibold uppercase tracking-[0.18em] border-b border-border data-[status=active]:text-highlight"
              >
                {n.label}
              </Link>
            ))}
            <Link to="/contact" className="btn-primary mt-4 w-full">
              Request Quote <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
