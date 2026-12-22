"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { navItems, site } from "@/config/site";
import { CloseIcon, GitHubIcon, MenuIcon } from "@/components/ui/Icons";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");
  const reduce = useReducedMotion();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Solid backdrop once the page scrolls.
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
      // Back in the hero: no section link should look active.
      if (window.scrollY < window.innerHeight * 0.4) setActive("");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in view.
  useEffect(() => {
    const sections = navItems
      .map((n) => document.getElementById(n.id))
      .filter((el): el is HTMLElement => Boolean(el));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  const close = useCallback((restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus) toggleRef.current?.focus();
  }, []);

  // Mobile menu: lock scroll, close on Escape, keep focus inside.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const first = panelRef.current?.querySelector<HTMLElement>("a,button");
    first?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab" && panelRef.current) {
        const items = Array.from(panelRef.current.querySelectorAll<HTMLElement>("a,button"));
        if (!items.length) return;
        const firstEl = items[0];
        const lastEl = items[items.length - 1];
        if (e.shiftKey && document.activeElement === firstEl) {
          e.preventDefault();
          lastEl.focus();
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    };
    const onResize = () => window.innerWidth >= 768 && setOpen(false);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open, close]);

  return (
    <header className="no-print fixed inset-x-0 top-0 z-50">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60] focus:rounded-[2px] focus:bg-charcoal focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <div
        className={`border-b transition-[background-color,border-color,padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled || open ? "border-line bg-paper/95 py-3" : "border-transparent bg-transparent py-5"
        }`}
      >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="group flex items-center gap-3 pr-2" aria-label={`${site.name}, back to top`}>
          <span className="title-serif grid size-9 place-items-center border border-terra text-[0.95rem] text-terra transition-colors duration-300 group-hover:bg-terra group-hover:text-paper">
            {site.initials}
          </span>
          <span className="title-serif hidden text-[1.1rem] text-charcoal sm:inline">{site.name}</span>
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-7">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={active === item.id ? "true" : undefined}
                  className={`relative py-2 text-[0.9rem] transition-colors duration-300 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:origin-left after:bg-terra after:transition-transform after:duration-500 after:ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    active === item.id
                      ? "text-charcoal after:scale-x-100"
                      : "text-muted after:scale-x-0 hover:text-charcoal hover:after:scale-x-100"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <a
            href={site.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden size-10 place-items-center rounded-full border border-line text-earth transition-colors duration-300 hover:border-terra hover:text-terra md:grid"
            aria-label="GitHub profile (opens in a new tab)"
          >
            <GitHubIcon size={19} />
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="grid size-10 place-items-center rounded-full text-charcoal md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="overflow-hidden border-b border-line bg-paper px-5 pt-2 pb-6 shadow-[0_24px_40px_-30px_rgba(39,36,33,0.5)] md:hidden"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav aria-label="Mobile">
              <ul className="flex flex-col">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={() => close(false)}
                      className={`title-serif flex items-center justify-between border-b border-line py-4 text-2xl ${
                        active === item.id ? "text-charcoal" : "text-earth"
                      }`}
                    >
                      {item.label}
                      {active === item.id ? <span aria-hidden className="h-[2px] w-6 bg-terra" /> : null}
                    </a>
                  </li>
                ))}
                <li className="pt-3">
                  <a
                    href={site.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 py-3 text-earth"
                  >
                    <GitHubIcon size={18} /> GitHub
                  </a>
                </li>
              </ul>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
