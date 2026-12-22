const STORAGE_KEY = "sis_discount_leads_v1";
const SHEET_URL_KEY = "sis_google_sheet_webhook";
const DEFAULT_GOOGLE_SHEET_URL =
  "https://script.google.com/macros/s/AKfycbyIgGtiVH4kVnp48NGP2_eJIPSxELu-ACYaJ3EoQ3EZCQPOXuyKSqY7me0t_4JAkQEl/exec";

export function getSavedLeads() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function findLeadByPhone(phone) {
  const digits = String(phone || "").replace(/\D/g, "").slice(-10);
  if (!digits) return null;
  return getSavedLeads().find((item) => item.phoneDigits === digits) || null;
}

export function getSheetWebhookUrl() {
  const envUrl = import.meta.env.VITE_GOOGLE_SHEET_URL || DEFAULT_GOOGLE_SHEET_URL;
  try {
    return localStorage.getItem(SHEET_URL_KEY) || envUrl;
  } catch {
    return envUrl;
  }
}

export function saveSheetWebhookUrl(url) {
  try {
    if (url && url.trim()) {
      localStorage.setItem(SHEET_URL_KEY, url.trim());
    } else {
      localStorage.removeItem(SHEET_URL_KEY);
    }
  } catch {
    // ignore storage errors
  }
}

export async function saveLeadRecord(lead) {
  const existing = getSavedLeads().filter((item) => item.phoneDigits !== lead.phoneDigits);
  const updated = [lead, ...existing];
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // ignore storage errors
  }

  const webhookUrl = getSheetWebhookUrl();
  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: "POST",
        mode: "no-cors",
        keepalive: true,
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(lead),
      });
    } catch {
      // keep local storage record even if webhook fails
    }
  }

  return updated;
}

export function clearAllLeads() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}

function escapeCsvCell(value) {
  const str = String(value ?? "").replace(/"/g, '""');
  return `"${str}"`;
}

export function exportLeadsToExcelCsv(leads) {
  const headers = [
    "Date & Time",
    "Customer Name",
    "Phone Number",
    "Delivery Address",
    "Product Interest",
    "Discount Won",
    "Coupon Code",
  ];

  const rows = leads.map((lead) =>
    [
      lead.createdAt,
      lead.name,
      lead.phone,
      lead.address,
      lead.interest,
      lead.prizeLabel,
      lead.couponCode,
    ]
      .map(escapeCsvCell)
      .join(",")
  );

  // UTF-8 BOM ensures Excel opens the CSV cleanly with Indian Rupee symbol and formatting
  const csvContent = "\uFEFF" + [headers.map(escapeCsvCell).join(","), ...rows].join("\r\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  const dateTag = new Date().toISOString().slice(0, 10);
  link.href = url;
  link.download = `Sivakami_Discount_Leads_${dateTag}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
