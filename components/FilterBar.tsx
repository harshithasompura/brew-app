"use client";

interface FilterBarProps {
  selectedRoast: string;
  selectedTaste: string;
  onRoastChange: (roast: string) => void;
  onTasteChange: (taste: string) => void;
}

const roasts = ["All", "Light", "Medium", "Dark"];
const tastes = [
  "All", "Sweet", "Bitter", "Acidic", "Earthy",
  "Spicy", "Smoky", "Fruity", "Chocolate", "Nutty", "Floral",
];

function StampButton({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`stamp-btn${active ? " stamp-btn--active" : ""}`}
    >
      {label.toUpperCase()}
    </button>
  );
}

export default function FilterBar({
  selectedRoast,
  selectedTaste,
  onRoastChange,
  onTasteChange,
}: FilterBarProps) {
  return (
    <div className="filter-bar">
      <div className="filter-section">
        <span className="filter-label">FILTER BY ROAST</span>
        <div className="filter-buttons">
          {roasts.map((r) => (
            <StampButton
              key={r}
              label={r}
              active={selectedRoast === r}
              onClick={() => onRoastChange(r)}
            />
          ))}
        </div>
      </div>

      <div className="filter-section">
        <span className="filter-label">FILTER BY TASTE</span>
        <div className="filter-buttons">
          {tastes.map((t) => (
            <StampButton
              key={t}
              label={t}
              active={selectedTaste === t}
              onClick={() => onTasteChange(t)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
