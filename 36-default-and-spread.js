// I denne oppgaven skal du kombinere Default Parameters og alle tre bruksområdene for Spread (...): i funksjonskall, i arrayer og i objekter (inkludert hvordan rekkefølgen avgjør når egenskaper overskrives).

const calculateDamage = function (baseDamage, multiplier = 1.5, bonus = 0) {
  return baseDamage * multiplier + bonus;
};

console.log(calculateDamage(100));
console.log(calculateDamage(100, 2));
console.log(calculateDamage(100, 2, 25));

const critHits = [412, 895, 230, 1240, 675, 510];

const highestCrit = Math.max(...critHits);
const lowestCrit = Math.min(...critHits);

console.log(highestCrit);
console.log(lowestCrit);

const hordeTanks = ["Baine", "Eitrigg"];
const hordeHealers = ["Zekhan", "Talanji"];

const raidRoster = [...hordeTanks, ...hordeHealers, "Thrall", "Sylvanas"];

const backupRoster = [...raidRoster];

backupRoster.push("Rexxar");

console.log(raidRoster);
console.log(backupRoster);

const baseAccount = {
  username: "ShadowWeaver",
  server: "Firemaw",
  level: 58,
  isOnline: false,
};

const sessionUpdate = {
  level: 60,
  isOnline: true,
};

const updatedAccount = { ...baseAccount, ...sessionUpdate, zone: "Orgrimmar" };

console.log(updatedAccount);

const revertedTest = { ...sessionUpdate, ...baseAccount };

console.log(revertedTest);
