const BLOCKED_WORDS = [
  "test",
  "testing",
  "fake",
  "dummy",
  "sample",
  "asdf",
  "asdfg",
  "qwer",
  "qwerty",
  "zxcv",
  "hjkl",
  "uiop",
  "abcd",
  "abcde",
  "none",
  "null",
  "nil",
  "xxx",
  "xyz",
  "blah",
];

function isGibberishWord(word) {
  const letters = word.toLowerCase().replace(/[^a-z]/g, "");
  if (!letters) return false;

  if (BLOCKED_WORDS.includes(letters)) return true;

  // 3+ identical consecutive letters (e.g. aaa, sss, ddd)
  if (/(.)\1{2,}/.test(letters)) return true;

  // Repeated 2-4 char gibberish chunks (e.g. safasfas, asdasdasd, ababab)
  if (/([a-z]{2,4})\1{1,}/.test(letters) && letters.length >= 6) {
    const match = letters.match(/([a-z]{2,4})\1+/);
    if (match && match[0].length >= letters.length * 0.55) return true;
  }

  // 5+ consecutive consonants inside a single word (allows "kshm" in Lakshmi)
  if (/[^aeiouy]{5,}/.test(letters)) return true;

  // Obvious keyboard-mash sequences
  if (/(xz|zx|qz|zq|jq|qj|xdf|sdfg|dfgh|fghj|xcvb|cvbn)/.test(letters)) return true;

  // 3+ letter word with zero vowels (excluding common street abbreviations like blk, rd, st, ext, opp, ngr)
  const allowedAbbr = new Set(["blk", "rd", "st", "ext", "opp", "ngr", "apt", "flr", "ph"]);
  if (letters.length >= 3 && !allowedAbbr.has(letters) && !/[aeiouy]/.test(letters)) {
    return true;
  }

  return false;
}

function hasKeyboardMashOrRepeat(text) {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return true;
  return words.some((w) => isGibberishWord(w));
}

export function normalizeIndianPhone(raw) {
  let digits = String(raw || "").replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    digits = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith("0")) {
    digits = digits.slice(1);
  }
  return digits;
}

export function validateCustomerLead({ name, phone, street, city, pincode }) {
  const errors = {};

  const trimmedName = String(name || "").trim();
  if (trimmedName.length < 3 || trimmedName.length > 50) {
    errors.name = "Please enter your full name (at least 3 letters).";
  } else if (!/^[a-zA-Z\s.'-]+$/.test(trimmedName)) {
    errors.name = "Name should contain only letters and spaces.";
  } else if (hasKeyboardMashOrRepeat(trimmedName)) {
    errors.name = "Please enter a genuine name.";
  }

  const digits = normalizeIndianPhone(phone);
  if (!/^[6-9]\d{9}$/.test(digits)) {
    errors.phone = "Enter a valid 10-digit Indian mobile number (starting with 6–9).";
  } else if (
    /^(\d)\1{9}$/.test(digits) ||
    digits === "9876543210" ||
    digits === "0123456789" ||
    digits === "1234567890" ||
    /^(\d{2})\1{4}$/.test(digits)
  ) {
    errors.phone = "Please enter your real active WhatsApp / mobile number.";
  }

  const trimmedStreet = String(street || "").trim();
  const streetWords = trimmedStreet.split(/\s+/).filter((w) => w.length >= 2);
  if (trimmedStreet.length < 8 || streetWords.length < 2) {
    errors.street = "Please enter your complete door/street/area address.";
  } else if (hasKeyboardMashOrRepeat(trimmedStreet.replace(/[^a-zA-Z\s]/g, " "))) {
    errors.street = "Please enter a real delivery street & area.";
  }

  const trimmedCity = String(city || "").trim();
  if (trimmedCity.length < 2 || !/^[a-zA-Z\s.'-]+$/.test(trimmedCity)) {
    errors.city = "Enter a valid city or town name.";
  } else if (hasKeyboardMashOrRepeat(trimmedCity)) {
    errors.city = "Please enter a real city name.";
  }

  const pinDigits = String(pincode || "").replace(/\D/g, "");
  if (!/^[1-9]\d{5}$/.test(pinDigits)) {
    errors.pincode = "Enter a valid 6-digit Indian pincode.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    normalizedPhone: digits,
    formattedAddress: `${trimmedStreet}, ${trimmedCity} - ${pinDigits}`,
  };
}
