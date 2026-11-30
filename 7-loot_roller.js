//Nå som du har tilgang til Math-objektet, kan koden din endelig generere tilfeldige tall og gjøre skikkelig avrunding. I denne oppgaven skal du bygge en enkel terning- og belønningsmotor ved å kombinere Math-metodene med string-metodene og template literals fra tidligere videoer.

const radius = 4.7;
const exactArea = Math.PI * radius ** 2;
const flooredArea = Math.floor(exactArea);
const ceiledArea = Math.ceil(exactArea);
const difference = Math.abs(14 - 22);
const d6Roll = Math.floor(Math.random() * 6) + 1;
const d20Roll = Math.floor(Math.random() * 20) + 1;
const goldReward = Math.floor(Math.random() * 6) + 25;

const rawItem = "  flame_sword  ";
const itemName = rawItem.trim().replace("_", " ").toUpperCase();

console.log(`Item: ${itemName}
D6: ${d6Roll} 
D20: ${d20Roll}
Gold: ${goldReward}
Floored: ${flooredArea}
Ceiled: ${ceiledArea}
Difference: ${difference}`);

const rankLetters = "SABCD";
const itemRank = rankLetters[Math.floor(Math.random() * rankLetters.length)];

console.log(itemRank);
