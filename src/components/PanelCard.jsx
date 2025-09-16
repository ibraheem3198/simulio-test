export default function PanelCard({ title, right, children }) {
  return (
    <section className="rounded-2xl border border-gray-200 shadow-sm overflow-hidden bg-white">
      {/* L'en-tête fait partie du bloc arrondi */}
      <header className="bg-gray-100/70 px-6 py-4 flex items-center justify-between">
        <h2 className="text-[22px] font-semibold text-gray-800">{title}</h2>
        {right}
      </header>

      <div className="p-6">
        {children}
      </div>
    </section>
  );
}
