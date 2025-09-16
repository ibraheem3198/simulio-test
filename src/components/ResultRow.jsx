export default function ResultRow({ label, value, className = "" }) {
  return (
    <div className={`py-3 border-b border-gray-200 last:border-b-0 ${className}`}>
      <div className="flex items-center">
        <span className="text-gray-600">{label}</span>
        <span className="ml-auto text-right font-medium text-gray-900">{value}</span>
      </div>
    </div>
  )
}
