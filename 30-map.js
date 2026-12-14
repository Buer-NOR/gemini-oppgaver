// I denne oppgaven skal du bruke array-metoden map til å lage nye arrayer basert på eksisterende data uten å endre originalen. Du skal transformere tall ved å beregne rabatt, rense og formatere tekststrenger, og bruke en array med objekter til å lage både en ny array med tekstsammendrag og en ny array med oppdaterte objekter.

const basePrices = [100, 250, 40, 600, 150];

const discountedPrices = basePrices.map(function (price) {
  return price * 0.8;
});

console.log(basePrices);
console.log(discountedPrices);

const rawUsernames = ["  hunterico  ", "DEVIK92", "  buerNOR  ", "espen_esse "];

const cleanHandles = rawUsernames.map(function (name) {
  return `@${name.trim().toLowerCase()}`;
});

console.log(cleanHandles);

const quests = [
  {
    title: "Defeat Hogger",
    xp: 450,
    isCompleted: true,
  },
  {
    title: "Clear Deadmines",
    xp: 1200,
    isCompleted: false,
  },
  {
    title: "Gather Wolf Pelts",
    xp: 200,
    isCompleted: true,
  },
  {
    title: "Escort Caravan",
    xp: 800,
    isCompleted: false,
  },
];

const questSummaries = quests.map(function (quest) {
  return `${quest.title} (${quest.xp} XP)`;
});

const doubleXpQuests = quests.map(function (quest) {
  return {
    title: quest.title,
    xp: quest.xp * 2,
    isCompleted: quest.isCompleted,
  };
});

console.log(questSummaries);
console.log(doubleXpQuests);
