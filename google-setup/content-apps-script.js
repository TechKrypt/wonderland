/**
 * ─────────────────────────────────────────────────────────────
 *  ROTARACT WONDERLAND — CONTENT API (Google Apps Script)
 *
 *  Serves the content spreadsheet as JSON for the website.
 *  Paste this into Extensions → Apps Script of the CONTENT
 *  spreadsheet, then Deploy → Web app (Execute as: Me,
 *  Access: Anyone). Put the /exec URL into CONTENT_ENDPOINT
 *  in src/constants/site.ts.
 *
 *  Editors only touch the spreadsheet — never this file.
 * ─────────────────────────────────────────────────────────────
 */

// Tab names the site expects. Keep in sync with the spreadsheet.
var TABS = [
  "News", "Events", "Stats", "Projects", "Leadership", "Testimonials",
  "Partners", "FAQs", "Timeline", "Gallery", "Training", "Settings"
];

// Responses are cached for 5 minutes so heavy traffic never
// slows the spreadsheet. Edits appear within ~5 min + page reload.
var CACHE_SECONDS = 300;

function doGet() {
  var cache = CacheService.getScriptCache();
  var cached = cache.get("content-json");
  if (cached) return respond_(cached);

  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var result = {};

  TABS.forEach(function (name) {
    var sheet = ss.getSheetByName(name);
    if (!sheet) { result[name.toLowerCase()] = []; return; }

    var values = sheet.getDataRange().getValues();
    if (values.length < 2) { result[name.toLowerCase()] = []; return; }

    var headers = values[0].map(function (h) { return String(h).trim(); });
    var rows = [];
    for (var i = 1; i < values.length; i++) {
      var row = values[i];
      var isEmpty = row.every(function (c) { return c === "" || c === null; });
      if (isEmpty) continue;
      var obj = {};
      headers.forEach(function (h, j) { if (h) obj[h] = row[j]; });
      rows.push(obj);
    }
    result[name.toLowerCase()] = rows;
  });

  var json = JSON.stringify(result);
  try { cache.put("content-json", json, CACHE_SECONDS); } catch (e) { /* payload too big for cache — still served */ }
  return respond_(json);
}

function respond_(json) {
  return ContentService
    .createTextOutput(json)
    .setMimeType(ContentService.MimeType.JSON);
}
