export default function InputRow({ label, children }) {
  return (
    <label className="block">
      {label && <div className="mb-2 text-sm font-medium text-gray-800">{label}</div>}
      {children}
    </label>
  );
}
