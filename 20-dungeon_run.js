// Her skal du kombinere alle løkketypene og kontrollverktøyene fra kapittelet i ett samlet oppdrag. Målet er å øve på vanlig for-løkke (både fremover med .length og nedtelling), for...of med continue og break, while-løkke med Math.random(), og å bygge en ny array med .push() og method chaining.

for (let i = 5; i > 0; i--) {
  console.log(i);
}

console.log("Raid Started!");

const dungeonFloors = [
  "Entrance Hall",
  "Goblin Barracks",
  "Cursed Library",
  "Lava Bridge",
  "Dragon's Lair",
];

for (let i = 0; i < dungeonFloors.length; i++) {
  console.log(`Floor ${i + 1}: ${dungeonFloors[i]}`);
}

const encounterQueue = [
  "Slime",
  "Mimic Trap",
  "Healing Fountain",
  "Skeleton Archer",
  "Shadow Boss",
  "Secret Chest",
];

for (const encounter of encounterQueue) {
  if (encounter === "Healing Fountain") {
    console.log("Resting");
    continue;
  } else if (encounter === "Shadow Boss") {
    console.log("The boss is here!!!!");
    break;
  }

  console.log(`Defeated ${encounter}!`);
}

let roll = 0;
let attempts = 0;

while (roll !== 6) {
  roll = Math.floor(Math.random() * 6) + 1;
  attempts++;
  console.log(roll);
}

console.log(`It took ${attempts} attempts to roll a 6!`);

const encodedRunes = ["drows", "dleihs", "noitop", "nogard"];

const decodedRunes = [];

for (const rune of encodedRunes) {
  const reversed = rune.split("").reverse().join("");
  decodedRunes.push(reversed);
}

console.log(decodedRunes);
