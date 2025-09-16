export default function SliderNumber({
  value, onChange, min = 0, max = 100, step = 1, unitRight
}) {
  return (
    <div className="space-y-2">
      <input
        type="range"
        className="w-full accent-purple-600"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      />
      <div className="flex items-center gap-2">
        <input
          type="number"
          className="w-24 border rounded-lg px-2 py-2 text-right focus:outline-none focus:ring-2 focus:ring-indigo-500"
          value={value}
          min={min}
          max={max}
          step={step}
          onChange={(e) => onChange(Number(e.target.value))}
        />
        {unitRight && <span className="text-gray-600">{unitRight}</span>}
      </div>
    </div>
  );
}
