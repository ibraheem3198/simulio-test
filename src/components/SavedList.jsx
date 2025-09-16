export default function SavedList({ items, onLoad, onDelete }) {
  if (!items?.length) {
    return (
      <div className="text-sm text-gray-500">
        Aucune simulation sauvegardée pour le moment.
      </div>
    );
  }

  return (
    <ul className="divide-y">
      {items.map((s) => (
        <li key={s.id} className="py-3 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="text-sm font-medium text-gray-900 truncate">
              {new Date(s.createdAt).toLocaleString("fr-FR")}
            </div>
            <div className="text-xs text-gray-500 truncate">
              Prix: {s.inputs.price.toLocaleString("fr-FR")} € · Apport: {s.inputs.apport.toLocaleString("fr-FR")} € ·
              Durée: {s.inputs.years} ans · Taux: {s.inputs.taux} %
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              className="px-3 py-1.5 rounded-lg text-sm font-medium bg-indigo-50 text-indigo-700 hover:bg-indigo-100"
              onClick={() => onLoad(s)}
            >
              Charger
            </button>
            <button
              className="px-3 py-1.5 rounded-lg text-sm font-medium bg-rose-50 text-rose-700 hover:bg-rose-100"
              onClick={() => onDelete(s.id)}
            >
              Supprimer
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
