"use client";

import { DownloadIcon } from "@/components/ui/Icons";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex h-11 items-center gap-2 rounded-[2px] bg-charcoal px-5 font-medium text-paper transition-colors hover:bg-earth"
    >
      <DownloadIcon size={18} /> Save as PDF
    </button>
  );
}
