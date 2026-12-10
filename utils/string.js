// LRM, RLM, ALM, LRE/RLE/PDF/LRO/RLO and LRI/RLI/FSI/PDI.
const BIDI_CONTROLS = /[\u200E\u200F\u061C\u202A-\u202E\u2066-\u2069]/g;
const EMBEDDINGS = { rtl: "\u202B", ltr: "\u202A" };
const POP_DIRECTIONAL_FORMATTING = "\u202C";

export function clearFormatting(text) {
  return text.replace(BIDI_CONTROLS, "").replace(/\*/g, "");
}

// Blank lines are left unwrapped so no invisible characters are added, and a
// trailing "\r" (CRLF input) is kept outside the embedding.
export function wrapLine(line, direction) {
  const lineEnding = line.endsWith("\r") ? "\r" : "";
  const content = lineEnding ? line.slice(0, -1) : line;
  if (!content.trim()) return line;
  return EMBEDDINGS[direction] + content + POP_DIRECTIONAL_FORMATTING + lineEnding;
}

export function applyDirection(text, direction) {
  return text
    .split("\n")
    .map((line) => wrapLine(line, direction))
    .join("\n");
}

export function detectDirection(text) {
  const clean = text.replace(BIDI_CONTROLS, "");
  const rtl = (clean.match(/[\u0600-\u06FF\u0750-\u077F\u0590-\u05FF\uFB50-\uFDFF\uFE70-\uFEFF]/g) || []).length;
  const ltr = (clean.match(/[a-zA-Z]/g) || []).length;
  return rtl >= ltr ? "rtl" : "ltr";
}

Object.assign(String.prototype, {
  clearFormatting() {
    return clearFormatting(String(this));
  },
  toRTL() {
    return applyDirection(String(this), "rtl");
  },
  toLTR() {
    return applyDirection(String(this), "ltr");
  },
  detectDirection() {
    return detectDirection(String(this));
  },
});
