# Midwit Detector

Un test in stile meme che ti piazza sulla bell curve dell'IQ in base a quanto sei "midwit". Non è scientifico, è satirico.

--- 

## Sviluppo locale

```bash
npm install
npm run dev
```

Apri `http://localhost:5173`.

### Test da mobile sulla stessa rete WiFi
Per provarlo dal telefono prima del deploy:
```bash
npm run dev -- --host
```
Vite stamperà un URL `http://192.168.x.x:5173` accessibile da qualsiasi dispositivo sulla stessa rete.

---

## Deploy su Vercel — guida completa

Tutto il processo dura ~5 minuti la prima volta. Costo: zero (free tier ampiamente sufficiente per un progetto del genere). Risultato: URL pubblico `https://nome-progetto.vercel.app` condivisibile ovunque.

### Prerequisiti
- Account **GitHub** (gratis: github.com/signup)
- Account **Vercel** (gratis: vercel.com/signup, login direttamente con GitHub)
- `git` installato sul tuo computer (`git --version` per verificare)

### Step 1 — Crea il repo su GitHub

1. Vai su https://github.com/new
2. **Repository name:** `midwit-detector` (o quello che vuoi)
3. Lascialo **Public** (oppure Private, funziona uguale)
4. **NON** spuntare "Add a README" — ce l'hai già
5. Click **Create repository**
6. Nella pagina successiva, copia l'URL del repo (es. `https://github.com/tuo-username/midwit-detector.git`)

### Step 2 — Push del codice da terminale

Dalla cartella del progetto:

```bash
cd midwit-detector
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/TUO-USERNAME/midwit-detector.git
git push -u origin main
```

Sostituisci `TUO-USERNAME` con il tuo nome utente GitHub. Se è la prima volta che usi git, GitHub ti chiederà di autenticarti — segui le istruzioni a schermo (di solito un personal access token o GitHub CLI).

### Step 3 — Importa il progetto in Vercel

1. Vai su https://vercel.com/new
2. Se non hai mai collegato GitHub a Vercel, click **Continue with GitHub** e autorizza l'app
3. Vedrai la lista dei tuoi repository. Trova `midwit-detector` e clicca **Import**
4. Nella schermata di configurazione:
   - **Framework Preset:** Vercel rileva automaticamente "Vite" — lascialo così
   - **Root Directory:** lascia `./` (default)
   - **Build Command:** lascia `npm run build` (default)
   - **Output Directory:** lascia `dist` (default)
   - **Environment Variables:** nessuna, ignora
5. Click **Deploy**

### Step 4 — Aspetta ~30-60 secondi

Vedrai una pagina con i log del build in tempo reale. Quando finisce:
- Vercel ti mostra un'anteprima dell'app
- Click su **Continue to Dashboard** o sull'anteprima per vedere il sito
- L'URL pubblico è qualcosa tipo `https://midwit-detector-xyz.vercel.app`

**Questo è il link da condividere.** Funziona da subito, su qualunque dispositivo, in qualunque parte del mondo.

### Bonus — Re-deploy automatico
Da ora in poi, ogni volta che fai `git push origin main`, Vercel rifa il deploy automaticamente in ~30 secondi. Zero comandi da imparare.

### Bonus — Dominio custom (opzionale)
Se compri un dominio (es. `midwit.lol` su Namecheap, ~12€/anno):
1. Nel dashboard Vercel del progetto → **Settings** → **Domains**
2. Aggiungi il dominio
3. Vercel ti dà 2 record DNS da copiare nel pannello del registrar
4. Propagazione: 1-60 minuti, poi il dominio punta al tuo sito con HTTPS automatico

---

## Alternative se non vuoi usare git/GitHub

### Vercel CLI (deploy diretto da terminale)
```bash
npm i -g vercel
cd midwit-detector
vercel
# segui le domande: login → nuovo progetto → conferma settings → deploy
```
Ti ritrovi un URL pubblico senza bisogno di repository GitHub.

### Netlify Drop (drag-and-drop, niente terminale)
```bash
npm run build
```
Poi vai su https://app.netlify.com/drop e trascina la cartella `dist/`. URL pronto in 10 secondi.

---

## Come modificare le domande

Tutte le domande sono nell'array `QUESTIONS` in cima a `src/App.jsx`. Ogni opzione ha un valore `s` (shift) che sposta l'IQ dal centro 100 — negativo = sinistra (brainlet), positivo = destra (schizo monk), vicino a zero = midwit center.

Le tier finali sono in `DIAGNOSES`. Modificale liberamente.

## Stack
- React 18 + Vite (dev server + build)
- Tailwind CSS (utility classes)
- lucide-react (icons)
- Bowlby One + Space Mono via Google Fonts
- L'immagine del meme è in `public/meme.png`
