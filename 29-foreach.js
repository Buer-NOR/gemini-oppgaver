// I denne oppgaven skal du bruke array-metoden forEach med anonyme callback-funksjoner for å gå gjennom elementer i en array. Du skal kombinere forEach med if-betingelser på tall, hente ut og formatere egenskaper fra en array med objekter, og bruke en ekstern variabel til å summere verdier gjennom en forEach-løkke.

const scores = [19, 22, 88, 21, 3, 32, 63, 17];

scores.forEach(function (score) {
  if (score >= 50) {
    console.log(`Passed with score: ${score}`);
  }
});

const inventory = [
  {
    name: "Iron Sword",
    quantity: 1,
    isEquipped: true,
  },
  {
    name: "Health Potion",
    quantity: 5,
    isEquipped: false,
  },
  {
    name: "Leather Shield",
    quantity: 1,
    isEquipped: true,
  },
  {
    name: "Mana Potion",
    quantity: 3,
    isEquipped: false,
  },
];

inventory.forEach(function (item) {
  const status = item.isEquipped ? "Equipped" : "In bag";
  console.log(`${item.name} (x${item.quantity}) - ${status}`);
});

const lootValues = [15, 40, 120, 25, 80];

let totalGold = 0;

lootValues.forEach(function (gold) {
  totalGold += gold;
});

console.log(`Total gold collected: ${totalGold}`);
