"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { ArrowUpIcon } from "@/components/ui/Icons";

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.9);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.button
          type="button"
          aria-label="Scroll to top"
          onClick={() => {
            window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
            document.getElementById("top")?.focus({ preventScroll: true });
          }}
          className="no-print fixed right-5 bottom-5 z-40 grid size-12 place-items-center rounded-full bg-charcoal text-paper shadow-[0_12px_30px_-12px_rgba(39,36,33,0.6)] transition-colors duration-300 hover:bg-terra sm:right-8 sm:bottom-8"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.25 }}
        >
          <ArrowUpIcon />
        </motion.button>
      ) : null}
    </AnimatePresence>
  );
}
