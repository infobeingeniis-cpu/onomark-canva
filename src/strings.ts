// Every user-visible string of the app, in one place.
// translations/en.json mirrors these strings: it is the file Canva asks you
// to upload in the Developer Portal so the UI can be localized.
export const S = {
  title: "ONOMARK Check",
  intro:
    "Check the name you are designing against live trademarks in the United States and Canada — verdict and explained matches, without leaving Canva.",
  nameLabel: "Brand name to check",
  namePlaceholder: "e.g. VELORA",
  registersLabel: "Registers",
  bothRegisters: "United States + Canada",
  usOnly: "United States only",
  caOnly: "Canada only",
  useSelectedText: "Use selected text as the name",
  selectedImageNote:
    "You have an image selected. The ONOMARK check is name-based: type the brand name (or select its text) and run the check; you can also export the design below.",
  check: "Check this name",
  checking: "Checking…",
  costNote:
    "A name check costs 100 credits on your ONOMARK account (50 at higher monthly volume). If a check cannot be completed, the charge is fully refunded.",
  keyLabel: "Your ONOMARK API key (starts with onmk_)",
  keyPlaceholder: "onmk_…",
  saveKey: "Save key on this device",
  clearKey: "Remove key",
  getKey: "Get a free key (25 trial credits)",
  keyHelp:
    "The key is stored only in this browser and is sent only to the ONOMARK API as the x-api-key header of your own checks. Support: support@onomark.com",
  exportDesign: "Export this design as PNG",
  openExport: "Open the exported PNG",
  fullReport: "Open the full report at onomark.com",
  verdictConflict: "Conflict",
  verdictHighRisk: "High risk",
  verdictReview: "Review the matches",
  verdictClear: "No matches found",
  owner: "Owner",
  status: "Status",
  classes: "Classes",
  similarity: "Similarity",
  moreMatches:
    "More matches exist than shown here. The full report is available at onomark.com.",
  creditsLine: "Credits charged: {charged} · Balance after: {balance}",
  errNoKey:
    "Add your API key first: paste the key from your ONOMARK developer panel below.",
  errShortName: "The name is too short — type at least 2 characters.",
  errInvalidKey:
    "That API key was not accepted. Check the key, or create a new one in the developer panel.",
  errCredits:
    "Not enough credits: a name check costs 100. The 25 free trial credits cover the validation endpoints — top up to run trademark checks.",
  errRevoked: "This key has been revoked. Create a new key in the developer panel.",
  errRate: "Rate limit reached. Wait a minute and run the check again. Nothing was charged.",
  errSource:
    "The check could not be completed. No credits were charged — the charge is fully refunded. Try again in a moment.",
  errGeneric:
    "Something went wrong. If it persists, write to support@onomark.com.",
  errNetwork: "Canva could not reach the ONOMARK API. Check your connection and try again.",
  notLegalAdvice: "This is an automated check, not legal advice.",
};
