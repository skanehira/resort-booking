import { FilterTag } from "../FilterTag";

export interface FilterOption {
  key: string;
  labelKey: string;
}

export interface FilterSectionProps {
  title: string;
  options: FilterOption[];
  selectedKeys: string[];
  onToggle: (key: string) => void;
  getLabel: (labelKey: string) => string;
}

export function FilterSection({
  title,
  options,
  selectedKeys,
  onToggle,
  getLabel,
}: FilterSectionProps) {
  return (
    <div className="py-4 border-b border-[var(--color-border-light)]">
      <h4 className="text-sm font-medium text-[var(--color-text-primary)] mb-3">{title}</h4>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <FilterTag
            key={option.key}
            label={getLabel(option.labelKey)}
            isSelected={selectedKeys.includes(option.key)}
            onToggle={() => onToggle(option.key)}
          />
        ))}
      </div>
    </div>
  );
}
