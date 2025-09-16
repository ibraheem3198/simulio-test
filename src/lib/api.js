const BASE_URL = "http://127.0.0.1:8001";

export async function computeWithApi({
  years, price, taux, assurance, apport,
  acqMonth, fAgence, fNotaire, travaux, revalo,
}) {
  // acqMonth = "YYYY-MM"
  const [annee, mois] = (acqMonth || "2025-07").split("-");

  const payload = {
    N: Number(years),
    C2: Number(price),
    T: Number(taux),
    ASSU: Number(assurance),
    apport: Number(apport),
    mois,               // "07"
    annee,              // "2025"
    fraisAgence: Number(fAgence),
    fraisNotaire: Number(fNotaire),
    TRAVAUX: Number(travaux),
    revalorisationBien: Number(revalo),
  };

  const res = await fetch(`${BASE_URL}/compute`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const txt = await res.text().catch(() => "");
    throw new Error(`API /compute ${res.status} – ${txt}`);
  }
  return res.json();
}
