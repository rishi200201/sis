// Paste this code into Extensions -> Apps Script in your Google Sheet:
// https://docs.google.com/spreadsheets/d/11wT7pjxaLPCuPiI7Sugg3UwKMxd-HrPREPo0JcrfMRg/edit

const SPREADSHEET_ID = "11wT7pjxaLPCuPiI7Sugg3UwKMxd-HrPREPo0JcrfMRg";

function doGet() {
  return ContentService.createTextOutput(
    JSON.stringify({ status: "connected", sheetId: SPREADSHEET_ID })
  ).setMimeType(ContentService.MimeType.JSON);
}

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

  const data = JSON.parse((e && e.postData && e.postData.contents) || "{}");
  const phone = String(data.phone || "").trim();
  const lastRow = sheet.getLastRow();

  if (phone && lastRow > 1) {
    const phones = sheet.getRange(2, 3, lastRow - 1, 1).getValues();
    for (let i = 0; i < phones.length; i++) {
      if (String(phones[i][0]).trim() === phone) {
        const rowNum = i + 2;
        sheet.getRange(rowNum, 2).setValue(data.name || "");
        sheet.getRange(rowNum, 4).setValue(data.address || "");
        sheet.getRange(rowNum, 5).setValue(data.interest || "");
        sheet.getRange(rowNum, 6).setValue(data.prizeLabel || "");
        sheet.getRange(rowNum, 7).setValue(data.couponCode || "");
        return ContentService.createTextOutput(
          JSON.stringify({ status: "updated" })
        ).setMimeType(ContentService.MimeType.JSON);
      }
    }
  }

  sheet.appendRow([
    data.createdAt || new Date().toLocaleString("en-IN"),
    data.name || "",
    phone,
    data.address || "",
    data.interest || "",
    data.prizeLabel || "",
    data.couponCode || "",
  ]);

  return ContentService.createTextOutput(
    JSON.stringify({ status: "ok" })
  ).setMimeType(ContentService.MimeType.JSON);
}
