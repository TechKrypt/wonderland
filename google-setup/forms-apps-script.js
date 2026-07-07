/**
 * ROTARACT WONDERLAND — FORM RECEIVER (Google Apps Script)
 * Paste into Extensions → Apps Script of EACH form spreadsheet
 * (Membership, Contact, Newsletter), deploy each as a Web app
 * (Execute as: Me, Access: Anyone), then paste the three /exec
 * URLs into FORM_ENDPOINTS in src/constants/site.ts.
 */
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var data = JSON.parse(e.postData.contents);

  // First submission creates the header row automatically
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(Object.keys(data));
  }
  var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  sheet.appendRow(headers.map(function (h) { return data[h] != null ? data[h] : ""; }));

  return ContentService.createTextOutput(
    JSON.stringify({ ok: true })
  ).setMimeType(ContentService.MimeType.JSON);
}
