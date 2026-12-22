// Paste this code into Extensions -> Apps Script in your Google Sheet:
// https://docs.google.com/spreadsheets/d/11wT7pjxaLPCuPiI7Sugg3UwKMxd-HrPREPo0JcrfMRg/edit

const SPREADSHEET_ID = "11wT7pjxaLPCuPiI7Sugg3UwKMxd-HrPREPo0JcrfMRg";

function doPost(e) {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheets()[0];

  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      "Date & Time",
      "Customer Name",
      "Phone Number",
      "Delivery Address",
      "Product Interest",
      "Discount Won",
      "Coupon Code",
    ]);
  }

  const data = JSON.parse(e.postData.contents || "{}");
  sheet.appendRow([
    data.createdAt || new Date().toLocaleString("en-IN"),
    data.name || "",
    data.phone || "",
    data.address || "",
    data.interest || "",
    data.prizeLabel || "",
    data.couponCode || "",
  ]);

  return ContentService.createTextOutput(
    JSON.stringify({ status: "ok" })
  ).setMimeType(ContentService.MimeType.JSON);
}
