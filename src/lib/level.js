// Seviye hesaplama mantığı ve kelime testi verisi

// Kelime testi: 5 tur, her turda 6 kelime (A2–C1 karışık)
// Puan: A2=1, B1=2, B2=3, C1=4
export const VOCABULARY_ROUNDS = [
  [
    { word: "big", level: "A2" },
    { word: "house", level: "A2" },
    { word: "journey", level: "B1" },
    { word: "argue", level: "B1" },
    { word: "fluent", level: "B2" },
    { word: "ubiquitous", level: "C1" },
  ],
  [
    { word: "table", level: "A2" },
    { word: "tired", level: "A2" },
    { word: "suggest", level: "B1" },
    { word: "negotiate", level: "B2" },
    { word: "eloquent", level: "B2" },
    { word: "ephemeral", level: "C1" },
  ],
  [
    { word: "happy", level: "A2" },
    { word: "friend", level: "A2" },
    { word: "achieve", level: "B1" },
    { word: "inevitable", level: "B2" },
    { word: "coherent", level: "B2" },
    { word: "meticulous", level: "C1" },
  ],
  [
    { word: "walk", level: "A2" },
    { word: "small", level: "A2" },
    { word: "clarify", level: "B1" },
    { word: "substantial", level: "B2" },
    { word: "phenomenon", level: "C1" },
    { word: "ambiguous", level: "B2" },
  ],
  [
    { word: "book", level: "A2" },
    { word: "work", level: "A2" },
    { word: "resolve", level: "B1" },
    { word: "sophisticated", level: "C1" },
    { word: "pragmatic", level: "C1" },
    { word: "nuance", level: "C1" },
  ],
];

// Seviye puanları
const LEVEL_POINTS = { A2: 1, B1: 2, B2: 3, C1: 4 };

// Seçilen kelimelerin toplam puanını hesapla
// selectedWords: [{ word, level }, ...] (tüm turlardan seçilenler)
export function calculateLevelScore(selectedWords) {
  return selectedWords.reduce(
    (sum, w) => sum + (LEVEL_POINTS[w.level] ?? 0),
    0
  );
}

// Puana göre seviye bandı döner
export function scoreToBand(score) {
  if (score <= 10) return "low";
  if (score <= 20) return "mid";
  return "high";
}
