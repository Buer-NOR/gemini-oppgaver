// I denne oppgaven skal du øve på å bruke .reduce() til å koke ned en array til én enkelt verdi. Du skal summere tall (både med og uten startverdi), finne den laveste verdien ved hjelp av sammenligning, og plukke ut både det mest verdifulle objektet og den totale gullverdien fra en liste med loot.

const roundPoints = [54, 78, 42, 91, 65];

const totalPoints = roundPoints.reduce((total, points) => total + points);

const totalWithBonus = roundPoints.reduce(
  (total, points) => total + points,
  100,
);

console.log(totalPoints, totalWithBonus);

const repairBills = [14.5, 8.2, 32.0, 4.75, 19.9];

const cheapestRepair = repairBills.reduce((minBill, currBill) => {
  if (currBill < minBill) {
    return currBill;
  } else {
    return minBill;
  }
});

console.log(cheapestRepair);

const lootDrops = [
  {
    item: "Shadowmourne Shard",
    goldValue: 450,
    dropChance: 12,
  },
  {
    item: "Flask of the Titans",
    goldValue: 85,
    dropChance: 65,
  },
  {
    item: "Ashes of Al'ar",
    goldValue: 5000,
    dropChance: 2,
  },
  {
    item: "Netherweave Cloth",
    goldValue: 25,
    dropChance: 90,
  },
];

const mostValuableItem = lootDrops.reduce((highValue, currValue) => {
  if (currValue.goldValue > highValue.goldValue) {
    return currValue;
  } else {
    return highValue;
  }
});

const totalGoldValue = lootDrops.reduce(
  (total, currValue) => total + currValue.goldValue,
  0,
);

console.log(mostValuableItem);

console.log(totalGoldValue);
