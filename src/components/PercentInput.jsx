export default function PercentInput({ value, onChange, step = 0.1, min = 0, addonLeft }) {
  if (addonLeft) {
    return (
      <div className="flex w-full rounded-lg overflow-hidden border">
        <span className="px-3 py-2 bg-gray-100 text-gray-700 whitespace-nowrap">
          {addonLeft}
        </span>
        <input
          type="number"
          className="flex-1 px-3 py-2 text-right focus:outline-none"
          value={value}
          step={step}
          min={min}
          onChange={(e) => onChange(Number(e.target.value))}
        />
        <span className="px-3 py-2 bg-gray-100 border-l">%</span>
      </div>
    );
  }
  // sinon version simple
  return (
    <div className="flex items-center gap-2">
      <input
        type="number"
        className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        value={value}
        step={step}
        min={min}
        onChange={(e) => onChange(Number(e.target.value))}
      />
      <span className="px-2 py-1 text-sm rounded bg-gray-100 border">%</span>
    </div>
  );
}
