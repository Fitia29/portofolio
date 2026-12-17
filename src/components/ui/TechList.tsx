import { techIcons } from "@/content/tech";

const LAYOUTS = {
  row: "flex-wrap items-center gap-x-[1.15em] gap-y-[.55em]",
  column: "flex-col items-start gap-y-[.5em] font-display font-medium tracking-[-.02em]",
} as const;

/** Liste de technologies : l'icône de chacune, suivie de son nom. */
export function TechList({ items, layout = "row", className = "" }: { items: readonly string[]; layout?: keyof typeof LAYOUTS; className?: string }) {
  return (
    <ul className={`flex text-paper ${LAYOUTS[layout]} ${className}`}>
      {items.map((name) => {
        const icon = techIcons[name];
        return (
          <li key={name} data-tech className="flex items-center gap-[.45em] whitespace-nowrap">
            {icon && (
              <svg viewBox="0 0 24 24" aria-hidden="true" fill={icon.color} className="size-[1.1em] shrink-0">
                <path d={icon.path} />
              </svg>
            )}
            {name}
          </li>
        );
      })}
    </ul>
  );
}
