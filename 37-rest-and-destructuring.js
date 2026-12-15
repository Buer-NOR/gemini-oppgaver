// I denne oppgaven skal du kombinere Rest Parameters (...) og Destructuring i alle tre varianter: utpakking fra arrayer, utpakking fra objekter (med nytt variabelnavn : og standardverdi =), og direkte utpakking i funksjonsparametere.

function announceRaid(raidLeader, mainTank, ...otherRaiders) {
  console.log(`Raid Leader: ${raidLeader}`);
  console.log(`Main Tank: ${mainTank}`);
  console.log(
    `Rest of roster (${otherRaiders.length} players): ${otherRaiders}`,
  );
}

announceRaid("Thrall", "Baine", "Zekhan", "Jaina", "Rexxar");

const leagueStandings = ["Magnus", "Mats", "Rune", "Stian", "Henrik", "Espen"];

const [firstPlace, secondPlace, thirdPlace, ...chasingPack] = leagueStandings;

console.log(firstPlace, secondPlace, thirdPlace, chasingPack);

const playerCard = {
  webName: "Saka",
  club: "Arsenal",
  cost: 10.2,
  totalPoints: 94,
};

const { webName, cost: price, injuryStatus = "Fit" } = playerCard;

console.log(webName, price, injuryStatus);

const fplWatchlist = [
  { name: "Saka", team: "Arsenal", price: 10.2, points: 94, isInjured: false },
  { name: "Pedro", team: "Brighton", price: 5.8, points: 45, isInjured: true },
  {
    name: "Mbeumo",
    team: "Brentford",
    price: 7.6,
    points: 88,
    isInjured: false,
  },
  {
    name: "Gabriel",
    team: "Arsenal",
    price: 6.2,
    points: 79,
    isInjured: false,
  },
];

function formatPlayer({ name, team, price = 4.5 }) {
  return `${name} (${team}) - £${price}m`;
}

console.log(formatPlayer(fplWatchlist[0]));

console.log(formatPlayer({ name: "Heaven", team: "Man Utd" }));

const topHealthySummary = fplWatchlist
  .filter(({ isInjured, points }) => !isInjured && points >= 70)
  .map(({ name, points }) => `${name}: ${points}pts`);

console.log(topHealthySummary);
