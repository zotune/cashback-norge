// Boxes are measured in the 1179 × 2556 captures from page-capture.mjs and cards-capture.mjs (assets/capture.json).
const headline = [150, 1150, 1030, 1600];
const bonusTop = [100, 420, 1080, 1000];
const deadline = [110, 2180, 1070, 2556];
const trumf = [40, 400, 1140, 1120];
const terms = [190, 420, 990, 1010];
// Talkmore card and its NettBonus row in assets/talkmore.png (cards-capture.mjs, capture.json).
const siteCard = [24, 600, 1089, 1300];
const siteRow = [66, 973, 1047, 1099];

window.buildScene = (R) => window.buildOfferScene(R, {
  hook: { word: "1000 kr", box: headline },
  steps: [
    { seg: "bonus", layer: "#bonus", box: headline, ring: [200, 1221, 980, 1516], word: "1000 kr", label: "#l-bonus", scale: 1.3 },
    { seg: "deadline", layer: "#bonus", box: deadline, ring: [200, 2266, 985, 2362], word: "14. desember", label: "#l-deadline", scale: 1.15, ty: 1000 },
    { seg: "trumf", layer: "#trumf", box: trumf, ring: [44, 420, 1135, 1112], word: "500 kr", label: "#l-trumf", scale: 1.05 },
    { seg: "terms", layer: "#terms", box: terms, ring: [200, 421, 980, 1009], word: "begge", label: "#l-terms", scale: 1.12, sound: "click" },
    { seg: "site", layer: "#site", box: siteCard, ring: siteRow, word: "Talkmore", label: "#l-find", scale: 1.15 },
    { seg: "activate", layer: "#bonus", box: bonusTop, ring: [117, 801, 1062, 981], word: "NettBonus", label: "#l-activate", scale: 1.12 },
  ],
  card: { seg: "math", word: "20 kr", emoji: "📱" },
});
