/**
 * Placeholder convention
 * ----------------------
 * Any string wrapped in square brackets, e.g. "[Graduation year]", is a placeholder
 * waiting for real information. Placeholders are highlighted during `npm run dev`
 * so they are easy to find, and are never rendered in a production build, so
 * unverified details cannot ship by accident.
 */
export const isDev = process.env.NODE_ENV !== "production";

export function isPlaceholder(value: string | undefined | null): boolean {
  if (!value) return true;
  const v = value.trim();
  return v.startsWith("[") && v.endsWith("]");
}

/** Returns the value only if it is real (not a placeholder). */
export function real(value: string | undefined | null): string | undefined {
  return value && !isPlaceholder(value) ? value : undefined;
}

/** True when an item should be rendered: always for real data, only in dev for placeholders. */
export function shouldRender(item: { placeholder?: boolean }): boolean {
  return !item.placeholder || isDev;
}
