export default function MoneyInput({ value, onChange, step = 1000, min = 0 }) {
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
      <span className="px-2 py-1 text-sm rounded bg-gray-100 border">€</span>
    </div>
  );
}
