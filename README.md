Simulio – Calculateur de crédit immo (Front + API)

Projet de test front-first avec un bonus backend.
L’objectif principal est l’UI et l’UX du simulateur. Le backend Python et l’API Auth (AdonisJS) sont optionnels et peuvent être coupés si besoin.

1) Aperçu

Front (obligatoire) : React + Vite + TailwindCSS
Page Simulation avec sliders (prix, travaux, durée…), inputs € / %, résultats en temps réel et sauvegarde locale.

API calcul (bonus) : FastAPI (Python) pour effectuer les calculs côté serveur.

API Auth (bonus) : AdonisJS (Node) avec tokens d’accès + endpoints d’exemple pour enregistrer/charger des simulations.

2) Arborescence (front)
src/
  App.jsx
  index.css
  pages/
    Simulation.jsx
  components/
    PanelCard.jsx
    InputRow.jsx
    MoneyInput.jsx
    PercentInput.jsx
    SliderNumber.jsx
    ResultRow.jsx
    SavedList.jsx
  lib/
    finance.js
    format.js
    storage.js
    api.js


Couleur de thème (sliders / boutons) : #573D61.
Les deux colonnes ont des coins arrondis et un en-tête gris clair.

3) Prérequis

Node.js 18+ (recommandé 20+)

npm 9+

(Bonus) Python 3.10+ si vous lancez l’API calcul

(Bonus) MySQL 8+ si vous lancez l’API Auth Adonis (ou changez pour SQLite)

4) Lancer le front

Depuis la racine du projet :

# 1- Installer
npm install

# 2- Démarrer en dev
npm run dev
# Ouvrir l'URL affichée (ex: http://localhost:5173)

Scripts utiles
npm run build   # build de production
npm run preview # prévisualiser le build localement

5) (Bonus) API calcul FastAPI (Python)

Dossier : backend_python/

Installation & lancement
cd backend_python
python -m venv .venv
. .\.venv\Scripts\Activate.ps1
pip install -r requirements.txt

# Démarrer l'API (port 8001)
uvicorn main:app --reload --port 8001

Endpoint
POST /compute
Content-Type: application/json

Exemple (PowerShell)
$body = @{
  N=25; C2=834000; T=3.5; ASSU=0.32; apport=50000;
  mois="07"; annee="2025"; fraisAgence=3; fraisNotaire=7.5;
  TRAVAUX=20000; revalorisationBien=1
} | ConvertTo-Json

Invoke-RestMethod -Method Post -Uri "http://127.0.0.1:8001/compute" -Body $body -ContentType 'application/json'


Le front peut appeler cette API via lib/api.js (bouton “Calculateur via API”, que vous pouvez masquer si non requis par la maquette).

6) (Bonus) API Auth AdonisJS

Dossier : backend-auth/ (créé avec API Starter Kit + guard access_tokens).

.env minimal (exemple MySQL)
TZ=UTC
PORT=3333
HOST=127.0.0.1
LOG_LEVEL=info
APP_KEY=changeme # généré à l'init
NODE_ENV=development

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=root
DB_DATABASE=simulio

Lancement
cd backend-auth
npm install
node ace migration:run
npm run dev
# http://127.0.0.1:3333

Endpoints (exemples)

POST /auth/register { email, password }

POST /auth/login { email, password } → { token }

GET /simulations (token requis)

POST /simulations (token requis)

Cette partie est facultative pour le rendu (focus front).

7) Configuration Tailwind

postcss.config utilise @tailwindcss/postcss.

Dans VS Code, pour éviter les faux warnings @tailwind :

// .vscode/settings.json
{
  "files.associations": { "*.css": "postcss" }
}

8) Personnalisation rapide (thème)

Couleur principale : #573D61.

src/index.css contient les styles des sliders :

:root{
  --simu:#573D61;
  --simuTrack:#D9CDDF; /* barre droite plus claire */
}


Vous pouvez ajuster les arrondis, ombres et arrière-plans via PanelCard.jsx et index.css.

9) Dépannage rapide

Page blanche / erreur Tailwind (unknown utility class)
Vérifier postcss.config.js (plugin @tailwindcss/postcss) et que index.css contient bien :

@tailwind base;
@tailwind components;
@tailwind utilities;


Redémarrer npm run dev.

Imports sensibles à la casse sous Windows
Respecter la casse dans les chemins (lib ≠ Lib).

Vite change de port (5173 → 5174)
Normal si 5173 est occupé. Utiliser l’URL affichée.

CORS (si front + API)
Autoriser http://localhost:5173 (ou 5174) côté backend (FastAPI / Adonis).