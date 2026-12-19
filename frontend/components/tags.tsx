type TagsProps = {
  items: string[];
  label: string;
  size?: "small" | "medium";
  className?: string;
};

export default function Tags({ items, label, size = "medium", className = "" }: TagsProps) {
  const sizeClass = size === "small" ? "px-4 py-2 text-xs tracking-wide" : "px-4 py-2 text-sm";

  return (
    <div className={`flex flex-wrap gap-2 ${className}`} aria-label={label}>
      {items.map((item) => (
        <span key={item} className={`rounded-full border border-[#A8B58A] bg-[#A8B58A]/25 font-medium text-[#2D3A47] ${sizeClass}`}>
          {item}
        </span>
      ))}
    </div>
  );
}
