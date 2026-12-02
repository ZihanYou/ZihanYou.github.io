import type { InstitutionBadge } from "@/content/institutions";

export function InstitutionBadges({ items }: { items?: InstitutionBadge[] }) {
  if (!items?.length) return null;
  return (
    <ul className="org-badges" aria-label="Participating institutions">
      {items.map((item) => (
        <li key={item.short} title={item.name}>
          {item.short}
        </li>
      ))}
    </ul>
  );
}
