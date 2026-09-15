export const STORAGE_KEY = "lilas-budget-data";
export const USER_NAME_PLACEHOLDER = "Ex. Gabrielle ou Gabrielle Bouchard";

export const INITIAL_CATEGORIES = [
  { id: "home", name: "Épicerie", defaultAmount: 160, icon: "⌂" },
  { id: "fun", name: "Plaisir", defaultAmount: 177, icon: "✦" },
  { id: "transport", name: "Transport", defaultAmount: 33, icon: "♢" },
  { id: "other", name: "Autre", defaultAmount: 27.51, icon: "⋯" },
];

export const PALETTE = [
  { icon: "⌂", accent: "#d9486d", tint: "#ffd6df" },
  { icon: "✦", accent: "#9c5fbd", tint: "#ead8f5" },
  { icon: "♢", accent: "#ee826f", tint: "#ffe0d6" },
  { icon: "○", accent: "#7fa28b", tint: "#dce9df" },
  { icon: "♡", accent: "#c2769b", tint: "#f2dce8" },
  { icon: "✿", accent: "#bb985d", tint: "#f3ead0" },
];

export const FREQUENCY_LABELS = {
  weekly: "Chaque semaine",
  biweekly: "Aux 2 semaines",
  semimonthly: "Deux fois par mois",
  monthly: "Chaque mois",
};

export const PERIOD_MESSAGES = {
  carryBalance: "Reporter le restant de cette période vers la nouvelle ?",
};
