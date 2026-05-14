# HALO Fund — Portfolio Dashboard

**Ursus Capital Management** — Heavy Assets, Low Obsolescence

A portfolio monitoring dashboard for the HALO Fund simulation environment. Built with React + Vite + Recharts, deployed on Vercel.

> ⚠️ **Simulation Environment** — This tracks a paper trading portfolio. No real LP capital is deployed. Not investment advice.

---

## Quick Start (Local Development)

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`

## Deploy to Vercel

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com), sign in, click **"Add New Project"**
3. Import your GitHub repo
4. Framework Preset: **Vite** (should auto-detect)
5. Click **Deploy** — no other configuration needed

---

## Weekly Data Update Workflow

All portfolio data lives in **`public/data.json`**. To update:

### 1. Edit `data.json` on GitHub

Navigate to `public/data.json` in your repo → Click the pencil icon → Edit directly.

### 2. Update NAV History

Add a new entry to the `navHistory` array with today's date and current NAV:

```json
{ "date": "2025-09-07", "nav": 31500000 }
```

### 3. Update Positions

For each active position, update `currentPrice` to the latest close. To add a new position:

```json
{
  "ticker": "XYZ",
  "name": "Company Name",
  "tier": 1,
  "sector": "Energy Infrastructure",
  "entryDate": "2025-09-01",
  "entryPrice": 100.00,
  "currentPrice": 105.50,
  "shares": 1000,
  "stopLoss": 90.00,
  "target": 120.00,
  "macroLens": "Why this fits HALO thesis",
  "status": "active",
  "notes": "Position-specific notes"
}
```

To close a position, change `"status": "active"` to `"status": "closed"`.

### 4. Commit & Auto-Deploy

Commit the changes on GitHub. Vercel will automatically rebuild and deploy within ~60 seconds.

---

## Data Schema Reference

### `fund`
| Field | Type | Description |
|-------|------|-------------|
| `name` | string | Fund short name |
| `fullName` | string | Full fund name |
| `startingNAV` | number | Starting NAV in USD |
| `inceptionDate` | string | YYYY-MM-DD inception |
| `currency` | string | Currency code |

### `navHistory[]`
| Field | Type | Description |
|-------|------|-------------|
| `date` | string | YYYY-MM-DD |
| `nav` | number | NAV in USD |

### `positions[]`
| Field | Type | Description |
|-------|------|-------------|
| `ticker` | string | Stock ticker |
| `name` | string | Company name |
| `tier` | number | 1, 2, or 3 |
| `sector` | string | HALO sector category |
| `entryDate` | string | YYYY-MM-DD |
| `entryPrice` | number | Entry price per share |
| `currentPrice` | number | Latest price per share |
| `shares` | number | Share count |
| `stopLoss` | number | Stop-loss price |
| `target` | number | Target price |
| `macroLens` | string | Macro thesis |
| `status` | string | "active" or "closed" |
| `notes` | string | Position notes |

### HALO Sectors
- Energy Infrastructure
- Transport & Logistics
- Industrial Mfg
- Mining & Resources
- Essential Services
- Real Assets

### Tier Targets
| Tier | Range | Horizon |
|------|-------|---------|
| Tier 1 — Strategic Core | 40–60% | 1–3 years |
| Tier 2 — Thematic | 25–35% | 3–12 months |
| Tier 3 — Tactical | 10–20% | 1 day–3 months |
| Cash | ≥10% | — |

---

## Tech Stack

- **React 18** + **Vite 5**
- **Recharts** for charts
- **DM Sans** (Google Fonts)
- **Vercel** (free tier hosting)

## License

Private — Ursus Capital Management
