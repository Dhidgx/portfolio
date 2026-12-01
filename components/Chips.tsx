type ChipsProps = {
  items: string[];
  label?: string;
  className?: string;
};

// Small, non-interactive tags for tools and skills.
export function Chips({ items, label, className = "" }: ChipsProps) {
  return (
    <ul aria-label={label} className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((item) => (
        <li key={item} className="rounded-full border border-line-strong bg-white/[0.03] px-3 py-1 text-small text-fg/90">
          {item}
        </li>
      ))}
    </ul>
  );
}
