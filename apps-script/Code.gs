/**
 * Trading Journal - Google Apps Script backend
 *
 * Setup:
 * 1. Open your Google Sheet.
 * 2. Extensions > Apps Script.
 * 3. Paste this code into Code.gs (replace everything).
 * 4. Set SHEET_NAME below to the tab that holds your trades.
 * 5. Deploy > New deployment > type "Web app".
 *      - Execute as: Me
 *      - Who has access: Anyone
 * 6. Copy the Web App URL and paste it into
 *    src/services/googleSheets.ts (GOOGLE_SCRIPT_URL).
 *
 * Expected header row (row 1), in this exact order:
 * Date | Pair | Direction | Entry | Stop Loss (SL) | Take Profit (TP) |
 * Risk ($) | Risk:Reward (RR) | Result | Profit/Loss ($) | Strategy Score | Notes
 */

var SHEET_NAME = "Sheet1"

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents)

    var ss = SpreadsheetApp.getActiveSpreadsheet()
    var sheet = ss.getSheetByName(SHEET_NAME) || ss.getSheets()[0]

    var row = [
      data.date || "",
      data.pair || "",
      data.direction || "",
      data.entry,
      data.stopLoss,
      data.takeProfit,
      data.risk,
      data.riskReward || "",
      data.result || "",
      data.profitLoss,
      data.strategyScore,
      data.notes || "",
    ]

    sheet.appendRow(row)

    return jsonResponse({ success: true, message: "Trade saved" })
  } catch (err) {
    return jsonResponse({ success: false, message: String(err) })
  }
}

function doGet() {
  return jsonResponse({ success: true, message: "Trading Journal API is running" })
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON,
  )
}
