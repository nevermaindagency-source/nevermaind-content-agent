# Never Maind — Content Generator Agent

> L'AI che lavora al posto tuo.

App Next.js deployata su Vercel che genera contenuti social per Never Maind tramite Claude AI.

---

## Stack

- **Next.js 14** (App Router)
- **React 18**
- **Anthropic Claude API** (claude-sonnet-4-20250514)
- **Vercel** per il deploy

---

## Setup Locale

```bash
# 1. Installa dipendenze
npm install

# 2. Crea il file env locale
cp .env.example .env.local
# Poi apri .env.local e inserisci la tua API key Anthropic

# 3. Avvia in sviluppo
npm run dev
# → http://localhost:3000
```

---

## Deploy su Vercel

### Metodo 1 — Da GitHub (raccomandato)

1. Crea un repo GitHub e pusha questo progetto
2. Vai su [vercel.com](https://vercel.com) → **Add New Project**
3. Importa il repo GitHub
4. Nella sezione **Environment Variables** aggiungi:
   - **Name:** `ANTHROPIC_API_KEY`
   - **Value:** `sk-ant-...` (la tua key reale)
5. Clicca **Deploy** — Vercel rileva automaticamente Next.js

### Metodo 2 — Via Vercel CLI

```bash
# Installa Vercel CLI
npm i -g vercel

# Deploy (ti chiede di fare login al primo run)
vercel

# Per production
vercel --prod
```

Quando chiede le environment variables, inserisci `ANTHROPIC_API_KEY`.

---

## Struttura Progetto

```
nevermaind-content-agent/
├── app/
│   ├── layout.js          # Root layout con font DM Mono
│   ├── page.js            # Content Agent UI
│   └── api/
│       └── generate/
│           └── route.js   # Route API sicura → Anthropic
├── public/
├── .env.example           # Template variabili ambiente
├── .gitignore             # Non espone .env e node_modules
├── next.config.js
└── package.json
```

---

## Sicurezza

La API key Anthropic **non è mai esposta al browser**.  
Tutte le chiamate passano dalla route `/api/generate` che gira server-side su Vercel.

---

## Aggiungere un Dominio Custom

1. Su Vercel → progetto → **Settings → Domains**
2. Aggiungi `tool.nevermaindagency.com` (o simile)
3. Configura il CNAME sul tuo DNS provider

---

*Never Maind Agency — nevermaindagency.com*
