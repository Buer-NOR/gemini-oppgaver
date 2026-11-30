// Oppgave: Arcade-spillerprofil & Poengmotor

const maxLevel = 100;
const rawUsername = "   shadow_hunter99   ";
const playerBio = 'They call me "The Boss" in this arena!';
let userLoggedIn = true;
const cleanUsername = rawUsername.trim().toUpperCase();

console.log(cleanUsername);

const displayName = cleanUsername.replace("_", " ");

console.log(displayName);

const nameLength = displayName.length;

console.log(nameLength);

//const initials = displayName[0] + displayName.slice(-1);
const initials = displayName[0] + displayName[displayName.length - 1];

console.log(initials);

const bossIndex = playerBio.indexOf("Boss");

console.log(bossIndex);

let score = 10;
score *= 2;
score -= 3;
const remainder = score % 2;

console.log(remainder);

let coins = 5;

console.log(coins);

const bonusCoins = coins++;
const superCoins = ++coins;

console.log(coins);
console.log(bonusCoins);
console.log(superCoins);

const divider = "=".repeat(25);
const summary =
  "Spiller: " +
  displayName +
  " (" +
  nameLength +
  " tegn)" +
  " | Poeng: " +
  score +
  " | Aktiv: " +
  userLoggedIn;

console.log(divider);
console.log(summary);
console.log(playerBio);
console.log(bossIndex);

const tag = displayName.slice(7);

console.log(tag);

console.log(typeof (0 / 0)); //Returnerer number som type. 0 / 0  vil returnere null, men null regnes som et number.
