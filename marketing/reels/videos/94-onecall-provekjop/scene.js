// Boxes are measured in the 1179 × 2556 captures from page-capture.mjs and cards-capture.mjs.
const plan = [45, 1060, 1134, 1498];
const bonus = [110, 408, 1065, 720];
const site = [24, 1558, 1089, 1876];

window.buildScene = (R) => window.buildOfferScene(R, {
  hook: { word: "1 kr", box: plan },
  steps: [
    { seg: "plan", layer: "#plan", box: plan, ring: [85, 1148, 1090, 1440], word: "2 kr", label: "#price", scale: 1.12 },
    { seg: "bonus", layer: "#bonus", box: bonus, ring: [105, 486, 750, 589], word: "300 kr", label: "#switch", scale: 1.14 },
    { seg: "terms", layer: "#bonus", box: bonus, ring: [105, 486, 750, 589], word: "PrøveKjøp", label: "#eligibility", scale: 1.14 },
    { seg: "site", layer: "#site", box: site, ring: [66, 1714, 1047, 1840], word: "OneCall", label: "#find", scale: 1.2 },
    { seg: "activate", layer: "#bonus", box: [110, 421, 1065, 986], ring: [117, 801, 1062, 981], label: "#activate", scale: 1.12 }
  ]
});
