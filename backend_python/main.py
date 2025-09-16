from fastapi import FastAPI
from pydantic import BaseModel, Field
from fastapi.middleware.cors import CORSMiddleware
from calc import CalculerMensualité39_bis2_ANCIEN

app = FastAPI(title="Simulio Compute API")

# CORS (dev)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], allow_credentials=True,
    allow_methods=["*"], allow_headers=["*"]
)

class ComputeIn(BaseModel):
    N: int = Field(..., description="Durée du prêt en années")
    C2: float = Field(..., description="Prix du bien")
    T: float = Field(..., description="Taux d'intérêt annuel (%)")
    ASSU: float = Field(..., description="Taux d'assurance annuel (%)")
    apport: float = 0
    mois: str = "07"          # "01".."12"
    annee: str = "2025"
    fraisAgence: float = 3
    fraisNotaire: float = 7.5
    TRAVAUX: float = 0
    revalorisationBien: float = 1

class ComputeOut(BaseModel):
    mensualite: float
    salaireMinimum: int
    fraisNotaire: float
    garantieBancaire: float
    fraisAgence2: float
    totalFinancer: float

@app.post("/compute", response_model=ComputeOut)
def compute(payload: ComputeIn):
    (M, I, A, fraisNotaire, garantieBancaire, salaireMinimum, df,
     fraisAgence2, totalFinancer, output2, output3, output4, output13, TRAVAUX) = \
        CalculerMensualité39_bis2_ANCIEN(
            payload.N, payload.C2, payload.T, payload.ASSU, payload.apport,
            payload.mois, payload.annee, payload.fraisAgence,
            payload.fraisNotaire, payload.TRAVAUX, payload.revalorisationBien
        )

    return {
        "mensualite": float(M),
        "salaireMinimum": int(salaireMinimum),
        "fraisNotaire": float(fraisNotaire),
        "garantieBancaire": float(garantieBancaire),
        "fraisAgence2": float(fraisAgence2),
        "totalFinancer": float(totalFinancer)
    }
