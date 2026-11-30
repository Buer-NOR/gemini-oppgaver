//Her skal du bruke kjedede betingelser (if og else if) til å plassere en spiller i riktig divisjon og tildele rolle og belønning. (Hold deg kun til if og else if – ingen else ennå).

const playerName = prompt("Your nickname:").trim().toLowerCase();
const playerMmr = parseInt(prompt("What is your MMR?"));

if (playerMmr < 0) {
  console.error("Invalid MMR");
} else if (playerMmr < 1000) {
  console.log("Division: Bronze");
} else if (playerMmr < 1500) {
  console.log("Division: Silver");
} else if (playerMmr < 2000) {
  console.log("Division: Gold");
} else if (playerName === "faker" && playerMmr >= 2000) {
  console.log("Division: Challenger");
} else if (playerMmr >= 2000) {
  console.log("Division: Diamond");
}

const playerRole = prompt("Do you want to play tank, healer or dps?")
  .trim()
  .toLowerCase();

if (playerRole === "tank") {
  console.log("You are a Tank!");
} else if (playerRole === "healer") {
  console.log("You are a Healer!");
} else if (playerRole === "dps") {
  console.log("You are a DPS!");
}

const lootPool = ["Common Skin", "Rare Emote", "Legendary Mount"];

if (playerMmr >= 1500) {
  alert(lootPool[Math.floor(Math.random() * lootPool.length)]);
}
