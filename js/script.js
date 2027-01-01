"use strict";

// Starter database. Add new entries using the same structure.
// Limits below concern specific materials and applications, not every toy.
const toyDirective = {
  title: "EU Toy Safety Directive — consolidated text (29 August 2026)",
  url: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A02009L0048-20260829"
};
const reach = {
  title: "REACH Regulation (EC) No 1907/2006",
  url: "https://eur-lex.europa.eu/eli/reg/2006/1907"
};
const chemicals = [
  {
    name: "Cadmium",
    category: "Heavy metal · Kadm",
    aliases: ["cadmium", "kadm", "7440-43-9", "cadmium compounds"],
    badge: "Hazard information", badgeType: "hazard",
    description: "Cadmium is a toxic metal. Its presence and potential exposure cannot be established by reading a toy label alone.",
    status: "Selected legal information checked",
    lastVerified: "2026-12-29",
    euRegulations: [
      "Directive 2009/48/EC, Annex II, Part III, point 13: cadmium migration limits of 1.3 mg/kg for dry, brittle, powder-like or pliable toy material; 0.3 mg/kg for liquid or sticky material; and 17 mg/kg for scraped-off material.",
      "The limits have specified applicability conditions. Migration is not the same as total chemical content.",
      "REACH Annex XVII, entry 23 addresses cadmium in specified materials and uses."
    ],
    regulationSources: [toyDirective, reach]
  },
  {
    name: "Lead",
    category: "Heavy metal · Ołów",
    aliases: ["lead", "ołów", "olow", "7439-92-1", "lead compounds"],
    badge: "Hazard information", badgeType: "hazard",
    description: "Lead can be harmful, particularly to children. A name or warning on a label does not establish exposure or concentration.",
    status: "Selected legal information checked",
    lastVerified: "2026-12-29",
    euRegulations: [
      "Directive 2009/48/EC, Annex II, Part III, point 13: lead migration limits of 2.0 mg/kg for dry, brittle, powder-like or pliable toy material; 0.5 mg/kg for liquid or sticky material; and 23 mg/kg for scraped-off material.",
      "The limits have specified applicability conditions. Migration is not the same as total chemical content."
    ],
    regulationSources: [toyDirective]
  },
  {
    name: "Phthalates",
    category: "Chemical group · Ftalany",
    aliases: ["phthalate", "phthalates", "ftalan", "ftalany", "DEHP", "DBP", "BBP", "DIBP", "DINP", "DIDP", "DNOP", "diethylhexyl phthalate", "dibutyl phthalate", "benzyl butyl phthalate", "diisobutyl phthalate", "117-81-7", "84-74-2", "85-68-7", "84-69-5"],
    badge: "Specific restrictions", badgeType: "restricted",
    description: "Phthalates are a family of chemicals, some used as plasticisers. Their properties and restrictions depend on the individual compound.",
    status: "Partially verified — selected compounds only",
    lastVerified: "2026-12-29",
    euRegulations: [
      "REACH Annex XVII, entry 51 restricts DEHP, DBP, BBP and DIBP in toys and childcare articles at 0.1% or more of the plasticised material by weight, individually or in combination, subject to the entry's conditions.",
      "Entry 52 restricts DINP, DIDP and DNOP above 0.1% by weight of plasticised material in toys or childcare articles that children can place in their mouths."
    ],
    regulationSources: [
      {title: "ECHA — REACH Annex XVII, entry 51", url: "https://echa.europa.eu/en/substances-restricted-under-reach/-/dislist/details/0b0236e1807e2d0d"},
      {title: "ECHA — REACH Annex XVII, entry 52", url: "https://echa.europa.eu/documents/10162/0923c10f-5495-16ee-5c0f-dd3613fbde6d"},
      reach
    ]
  },
  {
    name: "Bisphenols",
    category: "Chemical group · Bisfenole",
    aliases: ["bisphenols", "bisphenol", "bisphenol a", "bisphenol s", "bisphenol f", "bisfenol", "bisfenole", "bisfenol a", "BPA", "BPS", "BPF", "80-05-7"],
    badge: "Specific restrictions", badgeType: "restricted",
    description: "Bisphenols form a group of chemicals with different properties. Bisphenol A (BPA) has specific regulatory limits in certain toys.",
    status: "Partially verified — selected compounds only",
    lastVerified: "2026-12-29",
    euRegulations: [
      "Directive 2009/48/EC, Annex II, Appendix C specifies a BPA migration limit of 0.04 mg/L in toys intended for children under 36 months and other toys intended to be placed in the mouth, using the specified test methods.",
      "This BPA limit must not be applied automatically to other bisphenols or all products."
    ],
    regulationSources: [
      toyDirective,
      {title: "Commission Directive (EU) 2017/898 — BPA", url: "https://eur-lex.europa.eu/eli/dir/2017/898/oj"}
    ]
  },
  {
    name: "PFAS",
    category: "Chemical group · Per- and polyfluoroalkyl substances",
    aliases: ["PFAS", "PFOA", "PFOS", "PFHxS", "PFHxA", "perfluorooctanoic acid", "perfluorooctanesulfonic acid", "perfluoroalkyl", "polyfluoroalkyl", "perfluoroalkilowe", "polifluoroalkilowe"],
    badge: "Specific restrictions", badgeType: "restricted",
    description: "PFAS are a large group of chemicals. Restrictions and available evidence vary between individual substances and uses.",
    status: "Partially verified — selected compounds only",
    lastVerified: "2026-12-29",
    euRegulations: [
      "Regulation (EU) 2019/1021 on persistent organic pollutants includes controls for particular PFAS, such as PFOS, PFOA and PFHxS, with conditions and exemptions.",
      "There is no single limit in this database for all PFAS. Check the exact compound, product application and current legislation."
    ],
    regulationSources: [
      {title: "EU Persistent Organic Pollutants Regulation", url: "https://eur-lex.europa.eu/eli/reg/2019/1021"},
      {title: "ECHA — PFAS regulatory overview", url: "https://echa.europa.eu/hot-topics/perfluoroalkyl-chemicals-pfas"}
    ]
  }
];

const byId = id => document.getElementById(id);
const chemicalSearch = byId("chemicalSearch");
const chemicalResults = byId("chemicalResults");
const clearButton = byId("clearButton");
const photoInput = byId("photoInput");
const photoPreview = byId("photoPreview");
const previewWrap = byId("previewWrap");
const uploadStatus = byId("uploadStatus");
const ocrButton = byId("ocrButton");
const ocrStatus = byId("ocrStatus");
const ocrProgress = byId("ocrProgress");
const removePhoto = byId("removePhoto");
const labelText = byId("labelText");
const analyseButton = byId("analyseButton");
const clearText = byId("clearText");
const demoButton = byId("demoButton");
const report = byId("report");
const textStatus = byId("textStatus");

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
}
function setStatus(node, text, error = false) {
  node.textContent = text;
  node.classList.toggle("error", error);
}
function normalize(text) {
  return String(text).toLowerCase().replace(/ł/g, "l")
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[‐‑‒–—−]/g, "-");
}
function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function makeLink(source) {
  const link = element("a", source.title, "regulation-link");
  link.href = source.url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  return link;
}
function createChemicalCard(chemical, match = null) {
  const card = element("article", undefined, "chemical-card");
  const header = element("div", undefined, "chemical-header");
  const name = element("div");
  name.append(element(match ? "h4" : "h3", chemical.name),
    element("p", chemical.category, "chemical-category"));
  const safetyBadge = element("span", chemical.badge, "safety-badge " + chemical.badgeType);
  header.append(name, safetyBadge);
  card.append(header);
  if (match) {
    card.append(element("p", "Matched text: " + match.terms.join(", ") + ". This may be a claim, warning or ingredient mention.", "chemical-description"));
    match.snippets.forEach(snippet => card.append(element("p", snippet, "match-context")));
  }
  card.append(element("p", chemical.description, "chemical-description"));
  card.append(element("p", "Database status: " + chemical.status + " · Sources reviewed: " + chemical.lastVerified, "verification-date"));
  const regulations = element("div", undefined, "regulations-section");
  regulations.append(element("h4", "EU Safety Regulations"));
  const list = element("ul");
  chemical.euRegulations.forEach(rule => list.append(element("li", rule)));
  regulations.append(list, element("h4", "Official legal sources"));
  chemical.regulationSources.forEach(source => regulations.append(makeLink(source)));
  card.append(regulations);
  return card;
}

// Database search: Enter, Search button, examples and Clear.
function resetSearch() {
  chemicalResults.textContent = "Search the database to explore chemical substances.";
}
function searchChemicals() {
  const query = normalize(chemicalSearch.value.trim());
  chemicalResults.replaceChildren();
  if (!query) { resetSearch(); return; }
  const results = chemicals.filter(chemical =>
    [chemical.name, chemical.category, ...chemical.aliases].some(value => normalize(value).includes(query))
  );
  chemicalResults.append(element("p", results.length + " " + (results.length === 1 ? "entry" : "entries") + " found", "result-count"));
  if (!results.length) {
    chemicalResults.append(element("p", "No matching substances found in our starter database."));
    return;
  }
  results.forEach(chemical => chemicalResults.append(createChemicalCard(chemical)));
}
byId("chemicalForm").addEventListener("submit", event => {
  event.preventDefault();
  searchChemicals();
});
clearButton.addEventListener("click", () => {
  chemicalSearch.value = "";
  resetSearch();
  chemicalSearch.focus();
});
document.querySelectorAll("[data-query]").forEach(button => button.addEventListener("click", () => {
  chemicalSearch.value = button.dataset.query;
  searchChemicals();
}));

// Upload, file validation, preview and removal.
const MAX_FILE_SIZE = 10 * 1024 * 1024;
const ALLOWED_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
let selectedFile = null;
let photoUrl = null;
let photoVersion = 0;
let reading = false;
let demoText = false;
let sourceType = "manual text";

function invalidateReport() {
  report.hidden = true;
  byId("reportMatches").replaceChildren();
}
function resetEditor() {
  labelText.value = "";
  demoText = false;
  sourceType = "manual text";
  invalidateReport();
  setStatus(textStatus, "");
}
function clearPhoto({clearEditor = true, resetInput = true} = {}) {
  photoVersion++;
  if (photoUrl) URL.revokeObjectURL(photoUrl);
  photoUrl = null;
  selectedFile = null;
  if (resetInput) photoInput.value = "";
  photoPreview.removeAttribute("src");
  previewWrap.hidden = true;
  byId("fileName").textContent = "";
  setStatus(uploadStatus, "");
  setStatus(ocrStatus, "");
  ocrProgress.hidden = true;
  ocrProgress.value = 0;
  ocrButton.disabled = true;
  if (clearEditor) resetEditor();
}
photoInput.addEventListener("change", async () => {
  const file = photoInput.files[0];
  if (!file) return;
  clearPhoto({resetInput: false});
  const version = photoVersion;
  if (!(ALLOWED_TYPES.has(file.type) || (!file.type && /\.(jpe?g|png|webp)$/i.test(file.name)))) {
    photoInput.value = "";
    setStatus(uploadStatus, "Choose a JPG, PNG or WebP image.", true);
    return;
  }
  if (file.size === 0 || file.size > MAX_FILE_SIZE) {
    photoInput.value = "";
    setStatus(uploadStatus, "The image must be non-empty and no larger than 10 MB.", true);
    return;
  }
  const url = URL.createObjectURL(file);
  photoUrl = url;
  try {
    photoPreview.src = url;
    await photoPreview.decode();
    if (version !== photoVersion) return;
    if (photoPreview.naturalWidth * photoPreview.naturalHeight > 24000000) {
      clearPhoto();
      setStatus(uploadStatus, "This image is too large in resolution. Resize it to under 24 megapixels.", true);
      return;
    }
    selectedFile = file;
    byId("fileName").textContent = file.name + " · " + (file.size / 1024 / 1024).toFixed(2) + " MB";
    previewWrap.hidden = false;
    ocrButton.disabled = false;
    setStatus(uploadStatus, "Photo ready. You can read its text now.");
  } catch {
    if (version !== photoVersion) return;
    clearPhoto();
    setStatus(uploadStatus, "This file could not be opened as an image. Try another photo.", true);
  }
});
removePhoto.addEventListener("click", () => clearPhoto());

// OCR: Tesseract.js runs locally in the browser after the library and language
// models are downloaded. A manual text option remains available on failure.
let loadingLibrary = null;
function loadTesseract() {
  if (window.Tesseract) return Promise.resolve(window.Tesseract);
  if (loadingLibrary) return loadingLibrary;
  loadingLibrary = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/tesseract.js@6.0.1/dist/tesseract.min.js";
    const timeout = setTimeout(() => {
      script.remove();
      reject(new Error("OCR library download timed out."));
    }, 25000);
    script.onload = () => {
      clearTimeout(timeout);
      window.Tesseract ? resolve(window.Tesseract) : reject(new Error("OCR library unavailable."));
    };
    script.onerror = () => {
      clearTimeout(timeout);
      script.remove();
      reject(new Error("OCR library could not be loaded."));
    };
    document.head.append(script);
  }).catch(error => {
    loadingLibrary = null;
    throw error;
  });
  return loadingLibrary;
}
function setReadingState(active) {
  reading = active;
  photoInput.disabled = active;
  removePhoto.disabled = active;
  ocrButton.disabled = active || !selectedFile;
  labelText.disabled = active;
  clearText.disabled = active;
  demoButton.disabled = active;
  analyseButton.disabled = active;
}
ocrButton.addEventListener("click", async () => {
  if (!selectedFile || reading) return;
  invalidateReport();
  setStatus(textStatus, "");
  setReadingState(true);
  ocrProgress.hidden = false;
  ocrProgress.value = 0;
  setStatus(ocrStatus, "Loading text recognition (English and Polish)…");
  let worker = null;
  try {
    const Tesseract = await loadTesseract();
    worker = await Tesseract.createWorker(["eng", "pol"], 1, {
      logger(message) {
        if (message.status === "recognizing text") {
          ocrProgress.value = Math.max(0, Math.min(1, message.progress || 0));
          setStatus(ocrStatus, "Reading text… " + Math.round(ocrProgress.value * 100) + "%");
        } else {
          setStatus(ocrStatus, message.status ? "Preparing OCR: " + message.status + "…" : "Preparing OCR…");
        }
      }
    });
    const result = await worker.recognize(selectedFile);
    const text = (result.data.text || "").trim();
    if (!text) {
      setStatus(ocrStatus, "No readable text detected. Try a sharper photo or enter it manually.", true);
      return;
    }
    labelText.value = text;
    sourceType = "OCR text (reviewed or edited by the user)";
    demoText = false;
    ocrProgress.value = 1;
    setStatus(ocrStatus, "Text extracted. Check it against the original label before analysing.");
  } catch (error) {
    console.warn("OCR unavailable:", error);
    setStatus(ocrStatus, "Text recognition could not finish. Check your internet connection, try again, or enter the label text manually.", true);
  } finally {
    if (worker) {
      try { await worker.terminate(); } catch (error) { console.warn(error); }
    }
    ocrProgress.hidden = true;
    setReadingState(false);
  }
});

// Match whole chemical terms, not arbitrary substrings.
// A match is only a mention, never an inference that the chemical is present.
function findMatches(text) {
  const normalized = normalize(text);
  return chemicals.map(chemical => {
    const terms = [];
    const snippets = new Set();
    for (const alias of chemical.aliases) {
      const term = normalize(alias);
      const expression = new RegExp("(^|[^a-z0-9])(" + escapeRegex(term).replace(/\s+/g, "\\s+") + ")(?=$|[^a-z0-9])", "g");
      let found;
      while ((found = expression.exec(normalized)) !== null) {
        const index = found.index + found[1].length;
        if (!terms.includes(alias)) terms.push(alias);
        // Original text preserves surrounding claims such as "BPA-free".
        if (snippets.size < 3) {
          const start = Math.max(0, index - 45);
          const end = Math.min(text.length, index + found[2].length + 45);
          snippets.add((start > 0 ? "…" : "") + text.slice(start, end).trim() + (end < text.length ? "…" : ""));
        }
        // Limit scanning repeated occurrences of the same term.
        if (snippets.size >= 3) break;
      }
    }
    return {chemical, terms, snippets: [...snippets]};
  }).filter(match => match.terms.length > 0);
}
function generateReport() {
  const text = labelText.value.trim();
  invalidateReport();
  if (!text) {
    setStatus(textStatus, "Enter or recognise label text before generating a report.", true);
    labelText.focus();
    return;
  }
  if (text.length > 30000) {
    setStatus(textStatus, "Please use no more than 30,000 characters at a time.", true);
    return;
  }
  setStatus(textStatus, "");
  const matches = findMatches(text);
  byId("reportTitle").textContent = matches.length
    ? matches.length + " database " + (matches.length === 1 ? "entry" : "entries") + " mentioned"
    : "No database matches";
  const prefix = demoText ? "Fictional example. " : "";
  byId("reportSummary").textContent = prefix + "Source: " + sourceType + ". " + (matches.length
    ? "The text contains names or abbreviations associated with these entries. Review the context and official information."
    : "No names from the five-entry starter database were found. This does not mean the toy is free of these chemicals or safe.");
  matches.forEach(match => byId("reportMatches").append(createChemicalCard(match.chemical, match)));
  report.hidden = false;
}
analyseButton.addEventListener("click", generateReport);
labelText.addEventListener("input", () => { invalidateReport(); setStatus(textStatus, ""); });
clearText.addEventListener("click", () => { resetEditor(); labelText.focus(); });
demoButton.addEventListener("click", () => {
  clearPhoto();
  labelText.value = "FICTIONAL SAMPLE LABEL\nBPA-free material. Contains DEHP. Consult packaging instructions.";
  sourceType = "fictional sample text";
  demoText = true;
  invalidateReport();
  setStatus(textStatus, "Fictional text loaded. Generate a report to see how matching works.");
});
window.addEventListener("pagehide", () => {
  if (photoUrl) URL.revokeObjectURL(photoUrl);
});
