export function SelectFilter({
  label = "Filter",
  value,
  onChange,
  options = [],
  className = "",
}) {
  return (
    <select
      aria-label={label}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={`border rounded-lg px-2 py-1 text-sm font-semibold bg-white text-amber-800 ${className}`}
    >
      {options.map((option) => (
        <option key={option} value={option} className="bg-white text-amber-800">
          {option}
        </option>
      ))}
    </select>
  );
}