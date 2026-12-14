// I denne oppgaven skal du skrive egne arrow functions med implicit return, og kombinere arrow functions med både .map() og .forEach(). Du skal lage enkle hjelpefunksjoner på én linje, bygge nye tekststrenger og objekter med .map() uten return-nøkkelordet, og håndtere betinget logikk inne i en .forEach()-arrow function.

const calculateCritDamage = (baseDamage, multiplier) => baseDamage * multiplier;

const isReadyForRaid = (level) => (level >= 60 ? true : false);

console.log(calculateCritDamage(2, 4));

console.log(isReadyForRaid(51));

const partyMembers = [
  {
    name: "Grommash",
    role: "Tank",
    ilvl: 240,
  },
  {
    name: "Zuljin",
    role: "DPS",
    ilvl: 252,
  },
  {
    name: "Rehgar",
    role: "Healer",
    ilvl: 248,
  },
  {
    name: "Sylvanas",
    role: "DPS",
    ilvl: 255,
  },
];

const partyRoster = partyMembers.map(
  (player) => `${player.name} (${player.role}) - iLvl ${player.ilvl}`,
);

const upgradedParty = partyMembers.map((player) => ({
  name: player.name,
  role: player.role,
  ilvl: player.ilvl + 10,
}));

console.log(partyRoster);
console.log(upgradedParty);

const matchResults = [
  {
    opponent: "Arsenal",
    goalsFor: 2,
    goalsAgainst: 1,
  },
  {
    opponent: "Brighton",
    goalsFor: 0,
    goalsAgainst: 2,
  },
  {
    opponent: "Bournemouth",
    goalsFor: 1,
    goalsAgainst: 1,
  },
  {
    opponent: "Man Utd",
    goalsFor: 3,
    goalsAgainst: 0,
  },
];

matchResults.forEach((team) =>
  console.log(
    `${team.goalsFor > team.goalsAgainst ? "Win" : team.goalsFor === team.goalsAgainst ? "Draw" : "Loss"} vs ${team.opponent} (${team.goalsFor}-${team.goalsAgainst})`,
  ),
);
