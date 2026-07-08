import type { TradeParsedValues } from "@/lib/validation"

// =====================================================================
// SETUP (one time):
// 1. Open your Google Sheet -> Extensions -> Apps Script.
// 2. Paste the code from apps-script/Code.gs and Save.
// 3. Deploy -> New deployment -> Web app
//      - Execute as: Me
//      - Who has access: Anyone
// 4. Copy the Web app URL (ends in /exec) and paste it below.
// =====================================================================
const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbwNUgiz5kszdJLw-HNnQSWE8_zFZzgfWukn9M6cDGmAmfD9cZMt7IHPoGA5K8C_M_0Knw/exec"

export async function saveTrade(trade: TradeParsedValues): Promise<void> {
  if (
    !GOOGLE_SCRIPT_URL ||
    GOOGLE_SCRIPT_URL === "YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL"
  ) {
    throw new Error(
      "Google Sheet is not connected yet. Paste your Web app URL into src/services/googleSheets.ts.",
    )
  }

  // Build the payload in the exact order of the sheet columns.
  const payload = {
    date: trade.date,
    pair: trade.pair,
    direction: trade.direction,
    entry: trade.entry,
    stopLoss: trade.stopLoss,
    takeProfit: trade.takeProfit,
    risk: trade.risk,
    riskReward: trade.riskReward,
    result: trade.result,
    profitLoss: trade.profitLoss ?? "",
    strategyScore: trade.strategyScore,
    notes: trade.notes ?? "",
  }

  // "no-cors" lets the browser post straight to Google Apps Script with zero
  // CORS setup. The response is opaque (unreadable), but the row is written.
  await fetch(GOOGLE_SCRIPT_URL, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload),
  })
}
