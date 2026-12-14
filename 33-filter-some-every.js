// I denne oppgaven skal du øve på å hente ut delmengder av data med .filter(), koble sammen .filter() og .map() for å trekke ut spesifikke verdier fra objekter, og sjekke krav på tvers av en hel array med .every() og .some().

const fplSquad = [
  {
    name: "Saka",
    team: "Arsenal",
    price: 10.2,
    points: 94,
    isInjured: false,
  },
  {
    name: "Watkins",
    team: "Aston Villa",
    price: 9.0,
    points: 72,
    isInjured: false,
  },
  {
    name: "Pedro",
    team: "Brighton",
    price: 5.8,
    points: 45,
    isInjured: true,
  },
  {
    name: "Mbeumo",
    team: "Brentford",
    price: 7.6,
    points: 88,
    isInjured: false,
  },
  {
    name: "Mazraoui",
    team: "Man Utd",
    price: 4.6,
    points: 51,
    isInjured: true,
  },
  {
    name: "Gabriel",
    team: "Arsenal",
    price: 6.2,
    points: 79,
    isInjured: false,
  },
];

const highScorers = fplSquad.filter((player) => player.points >= 75);
const injuredPlayers = fplSquad.filter((player) => player.isInjured);

console.log(highScorers);
console.log(injuredPlayers);

const budgetHealthyNames = fplSquad
  .filter((player) => !player.isInjured && player.price < 8.0)
  .map((healthyPlayer) => healthyPlayer.name);

console.log(budgetHealthyNames);

const raidGroup = [
  { name: "Thrall", role: "DPS", ilvl: 254, hasFlask: true },
  { name: "Jaina", role: "DPS", ilvl: 258, hasFlask: true },
  { name: "Baine", role: "Tank", ilvl: 251, hasFlask: false },
  { name: "Zekhan", role: "Healer", ilvl: 249, hasFlask: true },
];

const allHighEnoughIlvl = raidGroup.every((player) => player.ilvl >= 245);
const everyoneHasFlask = raidGroup.every((player) => player.hasFlask);
const hasHealer = raidGroup.some((player) => player.role === "Healer");

console.log(allHighEnoughIlvl, everyoneHasFlask, hasHealer);
