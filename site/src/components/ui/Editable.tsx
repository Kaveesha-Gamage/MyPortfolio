import { isDev, isPlaceholder } from "@/lib/placeholder";

type Props = {
  value: string | undefined | null;
  /** Rendered element. Defaults to a span. */
  as?: "span" | "p" | "li" | "div";
  className?: string;
};

/**
 * Renders a value that may still be a [placeholder].
 * Real values render normally. Placeholders are highlighted in dev and omitted in production.
 */
export function Editable({ value, as: Tag = "span", className }: Props) {
  if (!value) return null;
  if (isPlaceholder(value)) {
    if (!isDev) return null;
    return (
      <Tag className={`placeholder-mark ${className ?? ""}`} title="Placeholder: edit in src/config or src/data">
        {value}
      </Tag>
    );
  }
  return <Tag className={className}>{value}</Tag>;
}
