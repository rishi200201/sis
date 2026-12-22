// Paste this code into Extensions -> Apps Script in your Google Sheet:
// https://docs.google.com/spreadsheets/d/11wT7pjxaLPCuPiI7Sugg3UwKMxd-HrPREPo0JcrfMRg/edit

const SPREADSHEET_ID = "11wT7pjxaLPCuPiI7Sugg3UwKMxd-HrPREPo0JcrfMRg";

function normalizePhone10(value) {
  return String(value || "").replace(/\D/g, "").slice(-10);
}

function findRowByPhone(sheet, phone10) {
  const lastRow = sheet.getLastRow();
  if (!phone10 || lastRow <= 1) return null;
  const rows = sheet.getRange(2, 1, lastRow - 1, 7).getValues();
  for (let i = 0; i < rows.length; i++) {
    if (normalizePhone10(rows[i][2]) === phone10) {
      return {
        rowNum: i + 2,
        name: rows[i][1] || "",
        phone: String(rows[i][2] || ""),
        prizeLabel: String(rows[i][5] || ""),
        couponCode: String(rows[i][6] || ""),
      };
    }
  }
  return null;
}

function doGet(e) {
  const checkPhone = normalizePhone10(e && e.parameter && e.parameter.checkPhone);
  if (checkPhone && checkPhone.length === 10) {
    const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheets()[0];
    const match = findRowByPhone(sheet, checkPhone);
    if (match && match.couponCode && match.couponCode !== "-") {
      return ContentService.createTextOutput(
        JSON.stringify({
          status: "duplicate",
          exists: true,
          name: match.name,
          prizeLabel: match.prizeLabel,
          couponCode: match.couponCode,
        })
      ).setMimeType(ContentService.MimeType.JSON);
    }
    return ContentService.createTextOutput(
      JSON.stringify({ status: "ok", exists: false })
    ).setMimeType(ContentService.MimeType.JSON);
  }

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
  const phone10 = normalizePhone10(data.phoneDigits || data.phone);

  // Server-side guard: reject invalid 10-digit Indian mobile numbers or blank names
  if (!/^[6-9]\d{9}$/.test(phone10) || !String(data.name || "").trim()) {
    return ContentService.createTextOutput(
      JSON.stringify({ status: "invalid", message: "Invalid customer details" })
    ).setMimeType(ContentService.MimeType.JSON);
  }

  const match = findRowByPhone(sheet, phone10);
  if (match) {
    // Already claimed a final coupon -> never overwrite or create duplicate
    if (match.couponCode && match.couponCode !== "-") {
      return ContentService.createTextOutput(
        JSON.stringify({
          status: "duplicate",
          prizeLabel: match.prizeLabel,
          couponCode: match.couponCode,
        })
      ).setMimeType(ContentService.MimeType.JSON);
    }
    // Update Pending Spin row with won prize & coupon
    sheet.getRange(match.rowNum, 2).setValue(data.name || "");
    sheet.getRange(match.rowNum, 4).setValue(data.address || "");
    sheet.getRange(match.rowNum, 5).setValue(data.interest || "");
    sheet.getRange(match.rowNum, 6).setValue(data.prizeLabel || "");
    sheet.getRange(match.rowNum, 7).setValue(data.couponCode || "");
    return ContentService.createTextOutput(
      JSON.stringify({ status: "updated" })
    ).setMimeType(ContentService.MimeType.JSON);
  }

  sheet.appendRow([
    data.createdAt || new Date().toLocaleString("en-IN"),
    data.name || "",
    phone10,
    data.address || "",
    data.interest || "",
    data.prizeLabel || "",
    data.couponCode || "",
  ]);

  return ContentService.createTextOutput(
    JSON.stringify({ status: "ok" })
  ).setMimeType(ContentService.MimeType.JSON);
}
