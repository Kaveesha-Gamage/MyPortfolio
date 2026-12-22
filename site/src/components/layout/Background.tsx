/**
 * Fixed ambient background: architectural shapes in the Stone + Terracotta palette
 * (a hairline terracotta circle, a sand arc and a few structural rules) over a faint grid and paper grain.
 * CSS-only transform animations on composited layers, so it costs almost nothing.
 */
export function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-paper">
      <div className="grid-backdrop absolute inset-0" />

      {/* Sand arc, lower left */}
      <div
        className="absolute -bottom-[38vmax] -left-[22vmax] h-[70vmax] w-[70vmax] rounded-full bg-sand/45 will-change-transform"
        style={{ animation: "drift 48s ease-in-out infinite" }}
      />

      {/* Terracotta hairline circles, upper right */}
      <div
        className="absolute -top-[18vmax] -right-[14vmax] h-[52vmax] w-[52vmax] rounded-full border border-terra/35 will-change-transform"
        style={{ animation: "drift 40s ease-in-out infinite reverse" }}
      />
      <div
        className="absolute -top-[12vmax] -right-[8vmax] h-[40vmax] w-[40vmax] rounded-full border border-terra/15 will-change-transform"
        style={{ animation: "drift 56s ease-in-out infinite" }}
      />

      {/* Structural rules */}
      <div className="absolute inset-y-0 left-[8%] hidden w-px bg-earth/8 lg:block" />
      <div className="absolute inset-y-0 right-[8%] hidden w-px bg-earth/8 lg:block" />

      <div className="grain absolute inset-0" />
    </div>
  );
}
