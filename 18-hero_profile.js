// Her skal du bygge en karakterprofil for et rollespill ved hjelp av et objekt. Målet er å øve på å opprette et object literal med ulike datatyper, hente ut verdier med punktnotasjon (.), oppdatere og legge til nye egenskaper, jobbe med arrays og nøstede objekter inni objektet, og lage en egen metode med this.

const hero = {
  name: "Aelar",
  heroClass: "Ranger",
  level: 12,
  isOnline: true,
  skills: ["Stealth", "Bow Mastery", "Tracking"],
  stats: {
    health: 140,
    stamina: 95,
    gold: 250,
  },
};

console.log(hero);

console.log(
  `Hero name is ${hero.name} and his class is ${hero.heroClass}. One of his masteries is ${hero.skills[1]}. He has ${hero.stats.gold} gold`,
);

hero.level++;

hero.stats.gold = hero.stats.gold - 100;

hero.guild = "Night Watch";

hero.skills.push("Trap Disarm");

console.log(hero);

hero.introduce = function () {
  console.log(
    `I am ${this.name}, a level ${this.level} ${this.heroClass} from ${this.guild}`,
  );
};

hero.introduce();

const guildRoster = [
  {
    name: "Buer",
    role: "Priest",
    level: 14,
  },
  {
    name: "Devik",
    role: "Warlock",
    level: 12,
  },
  {
    name: "hunterico",
    role: "Warrior",
    level: 18,
  },
];

console.log(guildRoster[1].name);

for (const member of guildRoster) {
  console.log(member.name);
}
