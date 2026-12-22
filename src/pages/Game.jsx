import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import {
  HiSparkles,
  HiCheckCircle,
  HiClipboardCopy,
  HiDownload,
  HiLockClosed,
  HiX,
  HiArrowRight,
  HiTable,
  HiTrash,
  HiExternalLink,
  HiArrowLeft,
  HiShieldCheck,
} from "react-icons/hi";
import {
  getSavedLeads,
  findLeadByPhone,
  getDeviceWonLead,
  checkPhoneInGoogleSheet,
  saveLeadRecord,
  clearAllLeads,
  exportLeadsToExcelCsv,
  getSheetWebhookUrl,
  saveSheetWebhookUrl,
} from "../utils/leadsStorage";
import { validateCustomerLead } from "../utils/leadValidation";

const WHATSAPP = "919840929841";
const OWNER_PIN = "9841";
const GOOGLE_SHEET_URL =
  "https://docs.google.com/spreadsheets/d/11wT7pjxaLPCuPiI7Sugg3UwKMxd-HrPREPo0JcrfMRg/edit?usp=sharing";

const APPS_SCRIPT_SNIPPET = `const SPREADSHEET_ID = "11wT7pjxaLPCuPiI7Sugg3UwKMxd-HrPREPo0JcrfMRg";

function normalizePhone10(value) {
  return String(value || "").replace(/\\D/g, "").slice(-10);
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
        couponCode: String(rows[i][6] || "")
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
      return ContentService.createTextOutput(JSON.stringify({
        status: "duplicate",
        exists: true,
        name: match.name,
        prizeLabel: match.prizeLabel,
        couponCode: match.couponCode
      })).setMimeType(ContentService.MimeType.JSON);
    }
    return ContentService.createTextOutput(JSON.stringify({ status: "ok", exists: false })).setMimeType(ContentService.MimeType.JSON);
  }
  return ContentService.createTextOutput(JSON.stringify({ status: "connected", sheetId: SPREADSHEET_ID })).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheets()[0];
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["Date & Time", "Customer Name", "Phone Number", "Delivery Address", "Product Interest", "Discount Won", "Coupon Code"]);
  }
  const data = JSON.parse((e && e.postData && e.postData.contents) || "{}");
  const phone10 = normalizePhone10(data.phoneDigits || data.phone);
  if (!/^[6-9]\\d{9}$/.test(phone10) || !String(data.name || "").trim()) {
    return ContentService.createTextOutput(JSON.stringify({ status: "invalid" })).setMimeType(ContentService.MimeType.JSON);
  }
  const match = findRowByPhone(sheet, phone10);
  if (match) {
    if (match.couponCode && match.couponCode !== "-") {
      return ContentService.createTextOutput(JSON.stringify({ status: "duplicate", prizeLabel: match.prizeLabel, couponCode: match.couponCode })).setMimeType(ContentService.MimeType.JSON);
    }
    sheet.getRange(match.rowNum, 2).setValue(data.name || "");
    sheet.getRange(match.rowNum, 4).setValue(data.address || "");
    sheet.getRange(match.rowNum, 5).setValue(data.interest || "");
    sheet.getRange(match.rowNum, 6).setValue(data.prizeLabel || "");
    sheet.getRange(match.rowNum, 7).setValue(data.couponCode || "");
    return ContentService.createTextOutput(JSON.stringify({ status: "updated" })).setMimeType(ContentService.MimeType.JSON);
  }
  sheet.appendRow([
    data.createdAt || new Date().toLocaleString("en-IN"),
    data.name || "",
    phone10,
    data.address || "",
    data.interest || "",
    data.prizeLabel || "",
    data.couponCode || ""
  ]);
  return ContentService.createTextOutput(JSON.stringify({ status: "ok" })).setMimeType(ContentService.MimeType.JSON);
}`;

const INTEREST_OPTIONS = [
  "Multi-Seed Health Podi",
  "Classic Gun Powder",
  "Paruppu Podi",
  "Kulumbu Millagai Thool",
  "Pure Chilli Powder",
  "Karuppu Kavuni Sathu Maavu",
  "Choco Nuts Instant Health Mix",
  "Butter Milk Masala",
  "Combo Packs",
  "The Gifting Tales",
];

const WHEEL_SLICES = [
  { label: "5% OFF", codePrefix: "SIS5", bg: "#E36613", text: "#FFFFFF", weight: 28 },
  { label: "10% OFF", codePrefix: "SIS10", bg: "#FAF6F0", text: "#111111", weight: 24 },
  { label: "₹30 OFF", codePrefix: "SIS30", bg: "#111111", text: "#FFFFFF", weight: 20 },
  { label: "15% OFF", codePrefix: "SIS15", bg: "#F9F1DF", text: "#111111", weight: 10 },
  { label: "Free Delivery", codePrefix: "SISFREE", bg: "#D0473E", text: "#FFFFFF", weight: 12 },
  { label: "₹50 OFF Combo", codePrefix: "SIS50", bg: "#FAF6F0", text: "#111111", weight: 6 },
];

function polarToCartesian(cx, cy, r, angleDegFromTop) {
  const rad = ((angleDegFromTop - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function createSlicePath(cx, cy, r, startAngle, endAngle) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? "0" : "1";
  return [
    "M", cx, cy,
    "L", start.x, start.y,
    "A", r, r, 0, largeArc, 0, end.x, end.y,
    "Z",
  ].join(" ");
}

function pickWeightedSliceIndex() {
  const total = WHEEL_SLICES.reduce((sum, s) => sum + s.weight, 0);
  let rand = Math.random() * total;
  for (let i = 0; i < WHEEL_SLICES.length; i += 1) {
    rand -= WHEEL_SLICES[i].weight;
    if (rand <= 0) return i;
  }
  return 0;
}

function generateCouponCode(prefix) {
  const suffix = Math.floor(1000 + Math.random() * 9000);
  return `${prefix}-${suffix}`;
}

const Game = () => {
  const existingDeviceWin = getDeviceWonLead();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    street: "",
    city: "",
    pincode: "",
    interest: "Combo Packs",
  });
  const [validatedLead, setValidatedLead] = useState(null);
  const [errors, setErrors] = useState({});
  const [checkingDuplicate, setCheckingDuplicate] = useState(false);
  const [duplicateNotice, setDuplicateNotice] = useState("");
  const [step, setStep] = useState(existingDeviceWin ? "result" : "form");
  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [wonRecord, setWonRecord] = useState(existingDeviceWin);
  const [copied, setCopied] = useState(false);

  // Owner leads modal state
  const [adminOpen, setAdminOpen] = useState(false);
  const [pinInput, setPinInput] = useState("");
  const [pinError, setPinError] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [leads, setLeads] = useState(() => getSavedLeads());
  const [sheetUrl, setSheetUrl] = useState(() => getSheetWebhookUrl());
  const [sheetSavedMsg, setSheetSavedMsg] = useState(false);
  const [scriptCopied, setScriptCopied] = useState(false);
  const [syncingAll, setSyncingAll] = useState(false);
  const [syncStatusMsg, setSyncStatusMsg] = useState("");

  const sliceAngle = 360 / WHEEL_SLICES.length;

  const sliceData = useMemo(() => {
    return WHEEL_SLICES.map((slice, i) => {
      const startAngle = i * sliceAngle;
      const endAngle = startAngle + sliceAngle;
      const midAngle = startAngle + sliceAngle / 2;
      const labelPos = polarToCartesian(180, 180, 114, midAngle);
      return {
        ...slice,
        path: createSlicePath(180, 180, 174, startAngle, endAngle),
        midAngle,
        labelPos,
      };
    });
  }, [sliceAngle]);

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (checkingDuplicate) return;

    const validation = validateCustomerLead(form);
    setErrors(validation.errors);
    if (!validation.isValid) return;

    const phone10 = validation.normalizedPhone;
    const formattedAddress = validation.formattedAddress;

    // 1. Check same device lock first
    const deviceWin = getDeviceWonLead();
    if (deviceWin) {
      setDuplicateNotice("You have already spun the wheel on this device. Here is your saved reward.");
      setWonRecord(deviceWin);
      setStep("result");
      return;
    }

    // 2. Check local cache by phone
    const localExisting = findLeadByPhone(phone10);
    if (localExisting && localExisting.couponCode && localExisting.couponCode !== "-") {
      setDuplicateNotice("This mobile number has already claimed a discount. Here is your coupon.");
      setWonRecord(localExisting);
      setStep("result");
      return;
    }

    // 3. Check live Google Sheet globally (blocks Incognito / other-device duplicates)
    setCheckingDuplicate(true);
    const remoteCheck = await checkPhoneInGoogleSheet(phone10);
    setCheckingDuplicate(false);

    if (remoteCheck && remoteCheck.exists) {
      const existingRemoteRecord = {
        id: `${Date.now()}`,
        createdAt: new Date().toLocaleString("en-IN"),
        name: remoteCheck.name || form.name.trim(),
        phone: phone10,
        phoneDigits: phone10,
        address: formattedAddress,
        interest: form.interest,
        prizeLabel: remoteCheck.prizeLabel,
        couponCode: remoteCheck.couponCode,
      };
      setDuplicateNotice("This phone number has already played and claimed a coupon.");
      setWonRecord(existingRemoteRecord);
      setStep("result");
      return;
    }

    const preparedLead = {
      id: localExisting?.id || `${Date.now()}`,
      createdAt: localExisting?.createdAt || new Date().toLocaleString("en-IN"),
      name: form.name.trim(),
      phone: phone10,
      phoneDigits: phone10,
      address: formattedAddress,
      interest: form.interest,
    };

    setValidatedLead(preparedLead);

    // Sync verified details immediately to Google Sheet as Pending Spin
    saveLeadRecord({
      ...preparedLead,
      prizeLabel: "Pending Spin",
      couponCode: "-",
    }).then((updated) => setLeads(updated));

    setStep("wheel");
  };

  const handleSpin = () => {
    if (spinning || !validatedLead) return;
    setSpinning(true);

    const winIndex = pickWeightedSliceIndex();
    const chosenSlice = WHEEL_SLICES[winIndex];
    const centerOffset = winIndex * sliceAngle + sliceAngle / 2;
    const jitter = (Math.random() - 0.5) * 20;
    const targetMod = (360 - centerOffset + jitter + 360) % 360;
    const nextRotation = rotation + 6 * 360 + ((targetMod - (rotation % 360) + 360) % 360);

    setRotation(nextRotation);

    setTimeout(async () => {
      const couponCode = generateCouponCode(chosenSlice.codePrefix);
      const record = {
        ...validatedLead,
        prizeLabel: chosenSlice.label,
        couponCode,
      };
      const updated = await saveLeadRecord(record);
      setLeads(updated);
      setWonRecord(record);
      setSpinning(false);
      setStep("result");
    }, 4300);
  };

  const handleCopyCoupon = () => {
    if (!wonRecord?.couponCode) return;
    navigator.clipboard?.writeText(wonRecord.couponCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClaimWhatsApp = () => {
    if (!wonRecord) return;
    const msg =
      `Hi Sivakami's Iyarkai Suvai! I played Spin & Win and unlocked a discount.\n\n` +
      `*Name:* ${wonRecord.name}\n` +
      `*Phone:* ${wonRecord.phone}\n` +
      `*Address:* ${wonRecord.address}\n` +
      `*Interested In:* ${wonRecord.interest}\n` +
      `*Discount Won:* ${wonRecord.prizeLabel}\n` +
      `*Coupon Code:* ${wonRecord.couponCode}\n\n` +
      `Please help me place my order with this discount.`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
  };

  const handleUnlockAdmin = (e) => {
    e.preventDefault();
    if (pinInput.trim() === OWNER_PIN) {
      setUnlocked(true);
      setPinError("");
      setLeads(getSavedLeads());
    } else {
      setPinError("Incorrect PIN. Please try again.");
    }
  };

  const handleSaveSheetUrl = (e) => {
    e.preventDefault();
    saveSheetWebhookUrl(sheetUrl);
    setSheetSavedMsg(true);
    setTimeout(() => setSheetSavedMsg(false), 3000);
  };

  const handleCopyScript = () => {
    navigator.clipboard?.writeText(APPS_SCRIPT_SNIPPET);
    setScriptCopied(true);
    setTimeout(() => setScriptCopied(false), 2500);
  };

  const handleSyncAllToSheet = async () => {
    if (!leads.length || syncingAll) return;
    setSyncingAll(true);
    setSyncStatusMsg("");
    for (const item of [...leads].reverse()) {
      await saveLeadRecord(item);
    }
    setSyncingAll(false);
    setSyncStatusMsg(`Sent ${leads.length} lead(s) to Google Sheet. Refresh your sheet to verify.`);
    setTimeout(() => setSyncStatusMsg(""), 5000);
  };

  const inputBase = "w-full rounded-xl px-4 py-3 text-sm font-semibold transition-all focus:outline-none";
  const inputStyle = { backgroundColor: "#FAF6F0", border: "1px solid #EAE4DC", color: "#111111" };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Standalone Branded Header */}
      <header
        className="w-full py-3.5 px-4 sm:px-8 border-b"
        style={{ backgroundColor: "#FAF6F0", borderColor: "#EAE4DC" }}
      >
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div
              className="h-10 w-10 rounded-xl overflow-hidden flex-shrink-0 border bg-white"
              style={{ borderColor: "#EAE4DC" }}
            >
              <img
                src="/images/logo-full.jpeg"
                alt="Sivakami's Iyarkai Suvai"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="leading-tight">
              <div
                className="font-bold text-sm sm:text-base leading-none"
                style={{ color: "#111111", fontFamily: "'Libre Baskerville', Georgia, serif" }}
              >
                Sivakami&apos;s
              </div>
              <div className="text-[10px] font-extrabold tracking-wider uppercase mt-0.5" style={{ color: "#E36613" }}>
                Iyarkai Suvai
              </div>
            </div>
          </div>

          <Link
            to="/"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold bg-white border transition-colors hover:bg-[#111111] hover:text-white"
            style={{ borderColor: "#EAE4DC", color: "#111111" }}
          >
            <HiArrowLeft className="w-3.5 h-3.5" />
            Visit Store
          </Link>
        </div>
      </header>

      {/* Hero Band */}
      <section
        className="py-8 sm:py-12 px-4 sm:px-6 text-center border-b"
        style={{ backgroundColor: "#FAF6F0", borderColor: "#EAE4DC" }}
      >
        <div className="max-w-2xl mx-auto">
          <span
            className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider mb-3"
            style={{ backgroundColor: "#F9F1DF", color: "#E36613", border: "1px solid #EADBC0" }}
          >
            <HiSparkles className="w-3.5 h-3.5" />
            Spin &amp; Win Rewards
          </span>
          <h1
            className="font-bold mb-2.5 leading-tight"
            style={{
              fontSize: "clamp(1.75rem, 4vw, 2.75rem)",
              color: "#111111",
              fontFamily: "'Libre Baskerville', Georgia, serif",
            }}
          >
            Unlock Your Exclusive Discount
          </h1>
          <p className="text-sm sm:text-base m-0" style={{ color: "#444444" }}>
            Enter your verified contact &amp; delivery details to spin once and win an instant discount coupon.
          </p>

          {/* Progress Steps */}
          <div className="flex items-center justify-center gap-2 sm:gap-4 mt-6 text-xs font-bold">
            {[
              { id: "form", num: "1", label: "Your Details" },
              { id: "wheel", num: "2", label: "Spin Wheel" },
              { id: "result", num: "3", label: "Claim Coupon" },
            ].map((item, idx) => {
              const active = step === item.id;
              const completed =
                (step === "wheel" && idx === 0) ||
                (step === "result" && idx < 2);
              return (
                <div key={item.id} className="flex items-center gap-2">
                  <span
                    className="w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-extrabold"
                    style={
                      active || completed
                        ? { backgroundColor: "#E36613", color: "#FFFFFF" }
                        : { backgroundColor: "#EAE4DC", color: "#666666" }
                    }
                  >
                    {completed ? "✓" : item.num}
                  </span>
                  <span style={{ color: active || completed ? "#111111" : "#777777" }}>
                    {item.label}
                  </span>
                  {idx < 2 && <span className="text-[#CFC5B6] hidden sm:inline">—</span>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="flex-1 py-10 sm:py-14 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Panel */}
            <div className="lg:col-span-6">
              {step === "form" && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-6 sm:p-8 rounded-[20px] bg-white"
                  style={{ border: "1px solid #EAE4DC", boxShadow: "0 12px 32px rgba(17,17,17,0.05)" }}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <h2
                      className="font-bold text-xl m-0"
                      style={{ color: "#111111", fontFamily: "'Libre Baskerville', Georgia, serif" }}
                    >
                      Enter Your Details
                    </h2>
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold" style={{ color: "#E36613" }}>
                      <HiShieldCheck className="w-4 h-4" />
                      1 Spin / Customer
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm mb-5" style={{ color: "#666666" }}>
                    Real details are required so we can apply your coupon to your delivery.
                  </p>

                  <form onSubmit={handleFormSubmit} className="space-y-4" noValidate>
                    <div>
                      <label className="block text-xs font-extrabold uppercase tracking-wider mb-1.5" style={{ color: "#444444" }}>
                        Full Name *
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Lakshmi Narayanan"
                        value={form.name}
                        onChange={(e) => {
                          setForm((p) => ({ ...p, name: e.target.value }));
                          if (errors.name) setErrors((p) => ({ ...p, name: "" }));
                        }}
                        className={inputBase}
                        style={{ ...inputStyle, borderColor: errors.name ? "#D0473E" : "#EAE4DC" }}
                      />
                      {errors.name && <p className="text-xs mt-1 m-0" style={{ color: "#D0473E" }}>{errors.name}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-extrabold uppercase tracking-wider mb-1.5" style={{ color: "#444444" }}>
                        10-Digit Mobile / WhatsApp Number *
                      </label>
                      <input
                        type="tel"
                        inputMode="numeric"
                        maxLength={13}
                        placeholder="e.g. 9840929841"
                        value={form.phone}
                        onChange={(e) => {
                          setForm((p) => ({ ...p, phone: e.target.value }));
                          if (errors.phone) setErrors((p) => ({ ...p, phone: "" }));
                        }}
                        className={inputBase}
                        style={{ ...inputStyle, borderColor: errors.phone ? "#D0473E" : "#EAE4DC" }}
                      />
                      {errors.phone && <p className="text-xs mt-1 m-0" style={{ color: "#D0473E" }}>{errors.phone}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-extrabold uppercase tracking-wider mb-1.5" style={{ color: "#444444" }}>
                        Door No, Street &amp; Area *
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. No 190, 164th Street, Muthamizh Nagar"
                        value={form.street}
                        onChange={(e) => {
                          setForm((p) => ({ ...p, street: e.target.value }));
                          if (errors.street) setErrors((p) => ({ ...p, street: "" }));
                        }}
                        className={inputBase}
                        style={{ ...inputStyle, borderColor: errors.street ? "#D0473E" : "#EAE4DC" }}
                      />
                      {errors.street && <p className="text-xs mt-1 m-0" style={{ color: "#D0473E" }}>{errors.street}</p>}
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-extrabold uppercase tracking-wider mb-1.5" style={{ color: "#444444" }}>
                          City / Town *
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Chennai"
                          value={form.city}
                          onChange={(e) => {
                            setForm((p) => ({ ...p, city: e.target.value }));
                            if (errors.city) setErrors((p) => ({ ...p, city: "" }));
                          }}
                          className={inputBase}
                          style={{ ...inputStyle, borderColor: errors.city ? "#D0473E" : "#EAE4DC" }}
                        />
                        {errors.city && <p className="text-xs mt-1 m-0" style={{ color: "#D0473E" }}>{errors.city}</p>}
                      </div>

                      <div>
                        <label className="block text-xs font-extrabold uppercase tracking-wider mb-1.5" style={{ color: "#444444" }}>
                          Pincode *
                        </label>
                        <input
                          type="tel"
                          inputMode="numeric"
                          maxLength={6}
                          placeholder="e.g. 600118"
                          value={form.pincode}
                          onChange={(e) => {
                            setForm((p) => ({ ...p, pincode: e.target.value.replace(/\D/g, "").slice(0, 6) }));
                            if (errors.pincode) setErrors((p) => ({ ...p, pincode: "" }));
                          }}
                          className={inputBase}
                          style={{ ...inputStyle, borderColor: errors.pincode ? "#D0473E" : "#EAE4DC" }}
                        />
                        {errors.pincode && <p className="text-xs mt-1 m-0" style={{ color: "#D0473E" }}>{errors.pincode}</p>}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-extrabold uppercase tracking-wider mb-1.5" style={{ color: "#444444" }}>
                        Interested Product
                      </label>
                      <select
                        value={form.interest}
                        onChange={(e) => setForm((p) => ({ ...p, interest: e.target.value }))}
                        className={inputBase}
                        style={inputStyle}
                      >
                        {INTEREST_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                    </div>

                    <button
                      type="submit"
                      disabled={checkingDuplicate}
                      className="w-full flex items-center justify-center gap-2 py-3.5 rounded-[30px] font-bold text-sm text-white transition-all hover:bg-[#111111] disabled:opacity-60 cursor-pointer mt-2"
                      style={{ backgroundColor: "#E36613" }}
                    >
                      {checkingDuplicate ? "Verifying Details..." : "Continue to Discount Wheel"}
                      {!checkingDuplicate && <HiArrowRight className="w-4 h-4" />}
                    </button>
                  </form>
                </motion.div>
              )}

              {step === "wheel" && validatedLead && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-6 sm:p-8 rounded-[20px]"
                  style={{ backgroundColor: "#FAF6F0", border: "1px solid #EAE4DC" }}
                >
                  <span className="text-xs font-extrabold uppercase tracking-wider" style={{ color: "#E36613" }}>
                    Details Verified
                  </span>
                  <h2
                    className="font-bold text-2xl mt-1 mb-3"
                    style={{ color: "#111111", fontFamily: "'Libre Baskerville', Georgia, serif" }}
                  >
                    Ready, {validatedLead.name.split(" ")[0]}!
                  </h2>
                  <p className="text-sm leading-relaxed mb-5" style={{ color: "#444444" }}>
                    Tap <strong>Spin the Wheel</strong> to reveal your exclusive discount on homemade podis, health mixes, or combo packs.
                  </p>
                  <div className="p-4 rounded-xl bg-white border mb-5 text-xs space-y-1.5" style={{ borderColor: "#EAE4DC", color: "#555555" }}>
                    <div><strong style={{ color: "#111111" }}>Name:</strong> {validatedLead.name}</div>
                    <div><strong style={{ color: "#111111" }}>Mobile:</strong> {validatedLead.phone}</div>
                    <div><strong style={{ color: "#111111" }}>Address:</strong> {validatedLead.address}</div>
                    <div><strong style={{ color: "#111111" }}>Preference:</strong> {validatedLead.interest}</div>
                  </div>
                  <button
                    type="button"
                    disabled={spinning}
                    onClick={handleSpin}
                    className="w-full flex items-center justify-center gap-2 py-3.5 rounded-[30px] font-bold text-sm text-white transition-all hover:bg-[#111111] disabled:opacity-60 cursor-pointer"
                    style={{ backgroundColor: "#E36613" }}
                  >
                    <HiSparkles className="w-4 h-4" />
                    {spinning ? "Spinning..." : "Spin the Wheel Now"}
                  </button>
                </motion.div>
              )}

              {step === "result" && wonRecord && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-6 sm:p-8 rounded-[20px] bg-white"
                  style={{ border: "2px solid #E36613", boxShadow: "0 16px 40px rgba(227,102,19,0.12)" }}
                >
                  {duplicateNotice && (
                    <div
                      className="mb-4 p-3 rounded-xl text-xs font-bold"
                      style={{ backgroundColor: "#FAF6F0", border: "1px solid #EAE4DC", color: "#444444" }}
                    >
                      {duplicateNotice}
                    </div>
                  )}
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider mb-3 text-white" style={{ backgroundColor: "#E36613" }}>
                    <HiCheckCircle className="w-4 h-4" />
                    Discount Unlocked
                  </div>
                  <h2
                    className="font-bold text-2xl sm:text-3xl mb-2"
                    style={{ color: "#111111", fontFamily: "'Libre Baskerville', Georgia, serif" }}
                  >
                    You Won {wonRecord.prizeLabel}!
                  </h2>
                  <p className="text-sm mb-5" style={{ color: "#555555" }}>
                    Congratulations, <strong>{wonRecord.name}</strong>. Use your coupon code below when ordering on WhatsApp.
                  </p>

                  <div
                    className="flex items-center justify-between gap-3 p-4 rounded-2xl mb-5"
                    style={{ backgroundColor: "#FAF6F0", border: "1.5px dashed #E36613" }}
                  >
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider" style={{ color: "#666666" }}>
                        Your Coupon Code
                      </div>
                      <div className="text-xl font-extrabold tracking-wide" style={{ color: "#111111" }}>
                        {wonRecord.couponCode}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyCoupon}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold bg-white border transition-colors hover:bg-[#111111] hover:text-white cursor-pointer"
                      style={{ borderColor: "#EAE4DC", color: "#111111" }}
                    >
                      <HiClipboardCopy className="w-4 h-4" />
                      {copied ? "Copied" : "Copy"}
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    <button
                      type="button"
                      onClick={handleClaimWhatsApp}
                      className="w-full flex items-center justify-center gap-2 py-3.5 rounded-[30px] font-bold text-sm text-white transition-all hover:opacity-90 cursor-pointer"
                      style={{ backgroundColor: "#25D366" }}
                    >
                      <FaWhatsapp className="w-5 h-5" />
                      Claim &amp; Order on WhatsApp
                    </button>
                    <Link
                      to="/products"
                      className="w-full flex items-center justify-center gap-2 py-3 rounded-[30px] font-bold text-sm bg-white transition-colors hover:bg-[#111111] hover:text-white"
                      style={{ color: "#111111", border: "1px solid #111111" }}
                    >
                      Explore Products &amp; Combos
                      <HiArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Right Panel: Discount Wheel */}
            <div className="lg:col-span-6 flex flex-col items-center justify-center">
              <div className="relative w-[290px] h-[290px] sm:w-[360px] sm:h-[360px] flex items-center justify-center">
                <div
                  className="absolute -top-3 left-1/2 -translate-x-1/2 z-20 w-0 h-0"
                  style={{
                    borderLeft: "14px solid transparent",
                    borderRight: "14px solid transparent",
                    borderTop: "24px solid #111111",
                    filter: "drop-shadow(0 3px 4px rgba(0,0,0,0.2))",
                  }}
                />

                <div
                  className="w-full h-full rounded-full p-2 shadow-xl"
                  style={{
                    backgroundColor: "#111111",
                    border: "4px solid #E36613",
                  }}
                >
                  <svg
                    viewBox="0 0 360 360"
                    className="w-full h-full rounded-full"
                    style={{
                      transform: `rotate(${rotation}deg)`,
                      transition: spinning
                        ? "transform 4.2s cubic-bezier(0.16, 0.85, 0.22, 1)"
                        : "none",
                    }}
                  >
                    {sliceData.map((s) => (
                      <g key={s.label}>
                        <path d={s.path} fill={s.bg} stroke="#EAE4DC" strokeWidth="1.5" />
                        <text
                          x={s.labelPos.x}
                          y={s.labelPos.y}
                          fill={s.text}
                          fontSize="13.5"
                          fontWeight="800"
                          fontFamily="Nunito, sans-serif"
                          textAnchor="middle"
                          dominantBaseline="middle"
                          transform={`rotate(${s.midAngle}, ${s.labelPos.x}, ${s.labelPos.y})`}
                        >
                          {s.label}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>

                <button
                  type="button"
                  disabled={step !== "wheel" || spinning}
                  onClick={handleSpin}
                  className="absolute z-20 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white flex flex-col items-center justify-center shadow-lg transition-transform hover:scale-105 disabled:opacity-80 disabled:cursor-not-allowed cursor-pointer"
                  style={{ border: "4px solid #E36613", color: "#111111" }}
                >
                  <span className="text-xs sm:text-sm font-extrabold tracking-wider">
                    {step === "wheel" ? (spinning ? "..." : "SPIN") : step === "result" ? "WON" : "LOCK"}
                  </span>
                </button>
              </div>

              <p className="text-xs mt-4 text-center font-semibold" style={{ color: "#777777" }}>
                {step === "form"
                  ? "Complete step 1 with real details to unlock the wheel."
                  : step === "wheel"
                    ? "Tap SPIN to claim your instant discount."
                    : "One spin per phone number & device. Redeemable on WhatsApp."}
              </p>
            </div>
          </div>

          {/* Minimal Standalone Footer Bar */}
          <div className="mt-14 pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-3" style={{ borderColor: "#EBEBEB" }}>
            <p className="text-xs m-0" style={{ color: "#777777" }}>
              © {new Date().getFullYear()} Sivakami&apos;s Iyarkai Suvai · Customer Rewards
            </p>
            <button
              type="button"
              onClick={() => setAdminOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold bg-[#FAF6F0] border transition-colors hover:border-[#E36613] cursor-pointer"
              style={{ borderColor: "#EAE4DC", color: "#444444" }}
            >
              <HiTable className="w-4 h-4" style={{ color: "#E36613" }} />
              Owner Google Sheet &amp; Excel
            </button>
          </div>
        </div>
      </main>

      {/* Owner Modal */}
      <AnimatePresence>
        {adminOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setAdminOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ backgroundColor: "rgba(17,17,17,0.75)", backdropFilter: "blur(6px)" }}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-white rounded-[20px] overflow-hidden shadow-2xl max-h-[88vh] flex flex-col"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b" style={{ backgroundColor: "#FAF6F0", borderColor: "#EAE4DC" }}>
                <div className="flex items-center gap-2">
                  <HiTable className="w-5 h-5" style={{ color: "#E36613" }} />
                  <h3 className="font-bold text-base m-0" style={{ color: "#111111", fontFamily: "'Libre Baskerville', Georgia, serif" }}>
                    Google Sheet Sync &amp; Customer Leads
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setAdminOpen(false)}
                  aria-label="Close modal"
                  className="w-8 h-8 rounded-full bg-white border flex items-center justify-center cursor-pointer"
                  style={{ borderColor: "#EAE4DC", color: "#111111" }}
                >
                  <HiX className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 overflow-y-auto flex-1">
                {!unlocked ? (
                  <form onSubmit={handleUnlockAdmin} className="max-w-sm mx-auto text-center py-6 space-y-4">
                    <div className="w-12 h-12 rounded-full bg-[#FAF6F0] flex items-center justify-center mx-auto" style={{ color: "#E36613" }}>
                      <HiLockClosed className="w-6 h-6" />
                    </div>
                    <h4 className="font-bold text-lg m-0" style={{ color: "#111111" }}>Enter Store Owner PIN</h4>
                    <p className="text-xs m-0" style={{ color: "#666666" }}>
                      Protects customer phone numbers &amp; delivery addresses.
                    </p>
                    <input
                      type="password"
                      placeholder="Enter 4-digit PIN"
                      value={pinInput}
                      onChange={(e) => setPinInput(e.target.value)}
                      className={inputBase}
                      style={inputStyle}
                    />
                    {pinError && <p className="text-xs m-0" style={{ color: "#D0473E" }}>{pinError}</p>}
                    <button
                      type="submit"
                      className="w-full py-3 rounded-full text-sm font-bold text-white cursor-pointer"
                      style={{ backgroundColor: "#E36613" }}
                    >
                      Unlock Leads Sheet
                    </button>
                  </form>
                ) : (
                  <div className="space-y-6">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="text-sm font-bold" style={{ color: "#111111" }}>
                        Collected Leads: <span style={{ color: "#E36613" }}>{leads.length}</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <a
                          href={GOOGLE_SHEET_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-bold text-white"
                          style={{ backgroundColor: "#111111" }}
                        >
                          Open Google Sheet
                          <HiExternalLink className="w-3.5 h-3.5" />
                        </a>
                        <button
                          type="button"
                          disabled={leads.length === 0}
                          onClick={() => exportLeadsToExcelCsv(leads)}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold text-white disabled:opacity-50 cursor-pointer"
                          style={{ backgroundColor: "#E36613" }}
                        >
                          <HiDownload className="w-4 h-4" />
                          Download Excel (.csv)
                        </button>
                        {leads.length > 0 && (
                          <button
                            type="button"
                            disabled={syncingAll}
                            onClick={handleSyncAllToSheet}
                            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-bold bg-[#FAF6F0] border cursor-pointer hover:border-[#E36613] disabled:opacity-60"
                            style={{ borderColor: "#EAE4DC", color: "#111111" }}
                          >
                            {syncingAll ? "Syncing..." : "Sync Leads to Sheet"}
                          </button>
                        )}
                        {leads.length > 0 && (
                          <button
                            type="button"
                            onClick={() => {
                              clearAllLeads();
                              setLeads([]);
                            }}
                            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-bold bg-[#FAF6F0] border cursor-pointer"
                            style={{ borderColor: "#EAE4DC", color: "#D0473E" }}
                          >
                            <HiTrash className="w-4 h-4" />
                            Clear
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Google Sheet Webhook Setup */}
                    <form onSubmit={handleSaveSheetUrl} className="p-4 rounded-2xl space-y-3" style={{ backgroundColor: "#FAF6F0", border: "1px solid #EAE4DC" }}>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <label className="text-xs font-extrabold uppercase tracking-wider" style={{ color: "#111111" }}>
                          Connected Google Sheet Web App URL
                        </label>
                        <button
                          type="button"
                          onClick={handleCopyScript}
                          className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold bg-white border cursor-pointer hover:border-[#E36613]"
                          style={{ borderColor: "#EAE4DC", color: "#111111" }}
                        >
                          <HiClipboardCopy className="w-3.5 h-3.5" />
                          {scriptCopied ? "Apps Script Copied!" : "Copy Apps Script for Sheet"}
                        </button>
                      </div>
                      <p className="text-[11px] m-0 leading-relaxed" style={{ color: "#666666" }}>
                        Update your Google Sheet&apos;s Apps Script to enable global duplicate-phone checking across all devices.
                      </p>
                      <div className="flex flex-col sm:flex-row gap-2">
                        <input
                          type="url"
                          placeholder="https://script.google.com/macros/s/.../exec"
                          value={sheetUrl}
                          onChange={(e) => setSheetUrl(e.target.value)}
                          className="flex-1 rounded-xl px-3 py-2 text-xs bg-white border focus:outline-none"
                          style={{ borderColor: "#EAE4DC", color: "#111111" }}
                        />
                        <button
                          type="submit"
                          className="px-4 py-2 rounded-xl text-xs font-bold text-white cursor-pointer"
                          style={{ backgroundColor: "#111111" }}
                        >
                          Save URL
                        </button>
                      </div>
                      {sheetSavedMsg && (
                        <p className="text-xs font-bold m-0" style={{ color: "#166534" }}>
                          Google Sheets Web App URL saved. New entries sync automatically.
                        </p>
                      )}
                      {syncStatusMsg && (
                        <p className="text-xs font-bold m-0" style={{ color: "#E36613" }}>
                          {syncStatusMsg}
                        </p>
                      )}
                    </form>

                    {/* Leads Table */}
                    {leads.length > 0 ? (
                      <div className="overflow-x-auto border rounded-xl" style={{ borderColor: "#EAE4DC" }}>
                        <table className="w-full text-left border-collapse text-xs">
                          <thead>
                            <tr style={{ backgroundColor: "#FAF6F0", color: "#111111" }}>
                              <th className="p-3 font-extrabold">Date</th>
                              <th className="p-3 font-extrabold">Name</th>
                              <th className="p-3 font-extrabold">Phone</th>
                              <th className="p-3 font-extrabold">Address</th>
                              <th className="p-3 font-extrabold">Interest</th>
                              <th className="p-3 font-extrabold">Discount</th>
                              <th className="p-3 font-extrabold">Coupon</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#EBEBEB]">
                            {leads.map((l) => (
                              <tr key={l.id} className="hover:bg-[#FAF6F0]/60">
                                <td className="p-3 whitespace-nowrap" style={{ color: "#666666" }}>{l.createdAt}</td>
                                <td className="p-3 font-bold" style={{ color: "#111111" }}>{l.name}</td>
                                <td className="p-3 whitespace-nowrap">{l.phone}</td>
                                <td className="p-3 min-w-[180px]">{l.address}</td>
                                <td className="p-3 whitespace-nowrap">{l.interest}</td>
                                <td className="p-3 font-bold whitespace-nowrap" style={{ color: "#E36613" }}>{l.prizeLabel}</td>
                                <td className="p-3 font-bold whitespace-nowrap" style={{ color: "#111111" }}>{l.couponCode}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : (
                      <div className="text-center py-10 text-sm" style={{ color: "#777777" }}>
                        No customer entries yet.
                      </div>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Game;
