# Trading Journal

A minimal single-page trading journal built with **React 19 + Vite + TypeScript + Tailwind CSS + shadcn/ui**, using **React Hook Form + Zod** for validation and **Axios** to append trades to a **Google Sheet** via a **Google Apps Script** Web App.

## Local development

```bash
pnpm install
pnpm dev
```

Then open the URL Vite prints (e.g. http://localhost:5173).

## Google Sheet setup

1. Create a Google Sheet.
2. In **row 1**, add these headers in this exact order:

   | Date | Pair | Direction | Entry | Stop Loss (SL) | Take Profit (TP) | Risk ($) | Risk:Reward (RR) | Result | Profit/Loss ($) | Strategy Score | Notes |

## Google Apps Script backend

1. In your Sheet, go to **Extensions → Apps Script**.
2. Replace the contents of `Code.gs` with the code in [`apps-script/Code.gs`](./apps-script/Code.gs).
3. If your tab isn't named `Sheet1`, update the `SHEET_NAME` variable.
4. Click **Deploy → New deployment**.
   - Type: **Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Authorize when prompted, then copy the **Web App URL**.

## Connect the app

Open `src/services/googleSheets.ts` and set:

```ts
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/XXXX/exec"
```

Save a trade and it will be appended as a new row in your sheet, followed by a
"Trade saved successfully!" toast.

## Build for production

```bash
pnpm build
pnpm preview
```

## Project structure

```
src/
 ├── components/
 │      TradingForm.tsx     # the full form + submit logic
 │      FormField.tsx       # label + error wrapper
 │      SubmitButton.tsx    # save button with loading state
 │      ui/                 # shadcn-style primitives
 ├── services/
 │      googleSheets.ts     # Axios POST to Apps Script
 ├── types/
 │      trade.ts            # Trade type
 ├── lib/
 │      validation.ts       # Zod schema
 │      utils.ts
 ├── App.tsx
 └── main.tsx
apps-script/
 └── Code.gs                # Google Apps Script backend
```
