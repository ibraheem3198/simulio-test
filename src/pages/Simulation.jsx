import { useEffect, useMemo, useState } from "react";
import PanelCard from "../components/PanelCard";
import InputRow from "../components/InputRow";
import MoneyInput from "../components/MoneyInput";
import PercentInput from "../components/PercentInput";
import SliderNumber from "../components/SliderNumber";
import ResultRow from "../components/ResultRow";
import SavedList from "../components/SavedList";
import { eur0 } from "../lib/format";
import { monthlyInsurance, monthlyPayment, requiredIncome } from "../lib/finance";
import { loadSimulations, saveSimulation, removeSimulation } from "../lib/storage";
import { computeWithApi } from "../lib/api";

export default function Simulation() {
  // valeurs par défaut proches de la maquette
  const [price, setPrice] = useState(834000);
  const [travaux, setTravaux] = useState(20000);
  const [fAgence, setFAgence] = useState(3);
  const [years, setYears] = useState(25);
  const [apport, setApport] = useState(50000);
  const [fNotaire, setFNotaire] = useState(7.5);
  const [taux, setTaux] = useState(3.5);
  const [assurance, setAssurance] = useState(0.32);
  const [revalo, setRevalo] = useState(1);
  const [acqMonth, setAcqMonth] = useState("2025-07");

  // liste des simulations sauvegardées
  const [saved, setSaved] = useState([]);
  useEffect(() => { setSaved(loadSimulations()); }, []);

  // hypothèse simple pour coller visuellement (local)
  const garantiePct = 1.3;

  // --- calcul local (fallback) ---
  const calcLocal = useMemo(() => {
    const fraisNotaire = (price * fNotaire) / 100;
    const fraisAgence = (price * fAgence) / 100;
    const sousTotal = price + fraisNotaire + travaux + fraisAgence - apport;
    const garantie = (sousTotal * garantiePct) / 100;
    const totalAFinancer = Math.max(0, Math.round(sousTotal + garantie));

    const mHorsAss = monthlyPayment(totalAFinancer, taux, years);
    const mAss = monthlyInsurance(totalAFinancer, assurance);
    const mensualite = Math.round(mHorsAss + mAss);

    const revenuMin = Math.round(requiredIncome(mensualite, 0.35));

    return { fraisNotaire, fraisAgence, garantie, totalAFinancer, mensualite, revenuMin };
  }, [price, fNotaire, travaux, fAgence, apport, garantiePct, taux, years, assurance]);

  // --- état API ---
  const [apiCalc, setApiCalc] = useState(null);     // {mensualite, salaireMinimum, fraisNotaire, garantieBancaire, fraisAgence2, totalFinancer}
  const [apiLoading, setApiLoading] = useState(false);
  const [apiError, setApiError] = useState("");

  async function handleComputeApi() {
    setApiError("");
    setApiLoading(true);
    try {
      const data = await computeWithApi({
        years, price, taux, assurance, apport,
        acqMonth, fAgence, fNotaire, travaux, revalo,
      });
      setApiCalc(data);
    } catch (e) {
      setApiError(e.message || "Erreur API");
      setApiCalc(null);
    } finally {
      setApiLoading(false);
    }
  }
  function resetApi() {
    setApiCalc(null);
    setApiError("");
  }

  // --- SAVE/LOAD localStorage ---
  function handleSave() {
    const rec = saveSimulation({
      inputs: { price, travaux, fAgence, years, apport, fNotaire, taux, assurance, revalo, acqMonth },
      results: apiCalc ? apiCalc : calcLocal,
      source: apiCalc ? "api" : "local",
    });
    setSaved((prev) => [rec, ...prev]);
    alert("✅ Simulation sauvegardée en local.");
  }
  function handleLoad(record) {
    const { inputs } = record;
    setPrice(inputs.price);
    setTravaux(inputs.travaux);
    setFAgence(inputs.fAgence);
    setYears(inputs.years);
    setApport(inputs.apport);
    setFNotaire(inputs.fNotaire);
    setTaux(inputs.taux);
    setAssurance(inputs.assurance);
    setRevalo(inputs.revalo);
    setAcqMonth(inputs.acqMonth);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function handleDelete(id) {
    const next = removeSimulation(id);
    setSaved(next);
  }

  // --- données affichées = API si dispo, sinon local ---
  const usingApi = Boolean(apiCalc);
  const mensualite = usingApi ? apiCalc.mensualite : calcLocal.mensualite;
  const fraisNotaireAff = usingApi ? apiCalc.fraisNotaire : calcLocal.fraisNotaire;
  const garantieAff   = usingApi ? apiCalc.garantieBancaire : calcLocal.garantie;
  const fraisAgenceAff= usingApi ? apiCalc.fraisAgence2 : calcLocal.fraisAgence;
  const totalAff      = usingApi ? apiCalc.totalFinancer : calcLocal.totalAFinancer;
  const revenuMinAff  = usingApi ? apiCalc.salaireMinimum : calcLocal.revenuMin;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="px-4 md:px-8 py-6">
    
      </header>

      <main className="px-4 md:px-8 pb-10">
        <div className="grid gap-6 lg:grid-cols-2">
         
          <PanelCard className="lg:pr-8">
            <h2 className="text-[22px] md:text-2xl font-semibold mb-6">
              Achat en résidence principale dans l'ancien
            </h2>

            <div className="space-y-6">
              <InputRow label="Prix du bien">
                <SliderNumber value={price} onChange={setPrice} min={0} max={1500000} step={1000} unitRight="€" />
              </InputRow>

              <InputRow label="Travaux">
                <SliderNumber value={travaux} onChange={setTravaux} min={0} max={200000} step={500} unitRight="€" />
              </InputRow>

              <PercentInput addonLeft="Frais d'agence" value={fAgence} onChange={setFAgence} />

              <InputRow label="Durée de votre prêt">
                <SliderNumber value={years} onChange={setYears} min={5} max={35} step={1} unitRight="ans" />
              </InputRow>

              <InputRow label="Apport">
                <MoneyInput value={apport} onChange={setApport} step={1000} min={0} />
              </InputRow>

              <PercentInput addonLeft="Frais de notaire" value={fNotaire} onChange={setFNotaire} />
              <PercentInput addonLeft="Taux d'intérêt" value={taux} onChange={setTaux} step={0.05} />
              <PercentInput addonLeft="Taux d'assurance" value={assurance} onChange={setAssurance} step={0.02} />
              <PercentInput addonLeft="Revalorisation du bien par an" value={revalo} onChange={setRevalo} />

              <InputRow label="Date d’acquisition">
                <input
                  type="month"
                  value={acqMonth}
                  onChange={(e) => setAcqMonth(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </InputRow>
            </div>
          </PanelCard>

         
          <div className="space-y-6">
            <PanelCard className="lg:pl-8">
              <div className="flex items-center justify-between">
                <h2 className="text-xl md:text-2xl font-semibold">Résultat de simulation</h2>
                <span className={`text-xs px-2 py-1 rounded-full ${usingApi ? "bg-emerald-100 text-emerald-700" : "bg-gray-100 text-gray-600"}`}>
                  {usingApi ? "Données : API" : "Données : Local"}
                </span>
              </div>

              <p className="mt-3 text-center text-base md:text-lg font-semibold text-purple-700">
                Votre mensualité sera de
              </p>
              <div className="mt-3 text-center">
                <span className="inline-block rounded-full px-6 py-3 text-3xl md:text-4xl font-extrabold bg-purple-100 text-purple-700">
                  {eur0(mensualite)}
                </span>
              </div>

              <div className="mt-6 divide-y">
                <ResultRow label="Prix du bien" value={eur0(price)} />
                <ResultRow label="Frais de Notaire" value={eur0(fraisNotaireAff)} />
                <ResultRow label="Garantie Bancaire" value={eur0(garantieAff)} />
                <ResultRow label="Travaux" value={eur0(travaux)} />
                <ResultRow label="Frais d'agence" value={eur0(fraisAgenceAff)} />
                <ResultRow label="Total à financer" value={eur0(totalAff)} />
                <ResultRow label="Revenu acquéreur minimum mensuel" value={eur0(revenuMinAff)} />
              </div>

              
              <div className="mt-6 flex flex-wrap items-center gap-3 justify-center">
             

                {usingApi && (
                  <button
                    className="inline-flex items-center justify-center rounded-xl bg-gray-200 px-4 py-3 font-semibold text-gray-800 hover:bg-gray-300 transition"
                    onClick={resetApi}
                  >
                    Réinitialiser (Local)
                  </button>
                )}

                <button
                  className="px-6 py-3 rounded-xl bg-[#573D61] hover:bg-[#4b3555] text-white font-semibold shadow"
                  onClick={handleSave}
                >
                  ENREGISTRER LA SIMULATION
                </button>
              </div>

              {apiError && (
                <div className="mt-4 text-sm text-rose-700 bg-rose-50 border border-rose-200 rounded-lg p-3">
                  {apiError}
                </div>
              )}
            </PanelCard>

            {/* Historique / chargement */}
            <PanelCard title="Simulations sauvegardées">
              <SavedList items={saved} onLoad={handleLoad} onDelete={handleDelete} />
            </PanelCard>
          </div>
        </div>
      </main>
    </div>
  );
}
