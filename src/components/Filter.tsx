type FilterProps = {
  label: string;
  options: string[];
  selected: string | null;
  onChange: (selected: string | null) => void;
};

export function Filter({ label, options, selected, onChange }: FilterProps) {
  return (
    <div className="ml-4">
      <span>{label}:</span>
      <select
        className="ml-2"
        onChange={(event) => {
          onChange(event.target.value === "" ? null : event.target.value);
        }}
        value={selected ?? ""}
      >
        <option value="">All</option>
        {options.map((filter) => (
          <option key={filter}>{filter}</option>
        ))}
      </select>
    </div>
  );
}
