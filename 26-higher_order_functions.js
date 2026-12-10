// 26-higher_order_functions.js) skal du øve på begge sidene av Higher Order Functions: å sende en funksjon inn som argument i en annen funksjon (uten å kjøre den på forhånd), å bruke en innsendt funksjon til å behandle tall i en array, og å lage en funksjonsfabrikk (factory function) som returnerer skreddersydde funksjoner.

function castFireball() {
  console.log("Casting Fireball!");
}

function repeatAction(actionFunc, times) {
  if (typeof actionFunc !== "function" || typeof times !== "number") {
    return;
  }

  for (let i = 0; i < times; i++) {
    actionFunc();
  }
}

repeatAction(castFireball, 3);

const doublePoints = function (points) {
  return points * 2;
};

function applyBonus(scores, bonusFunc) {
  if (!Array.isArray(scores) || typeof bonusFunc !== "function") {
    return [];
  }

  const updatedScores = [];

  for (const score of scores) {
    updatedScores.push(bonusFunc(score));
  }

  return updatedScores;
}

console.log(applyBonus([10, 25, 40], doublePoints));

function createLevelGate(minLevel, maxLevel) {
  return function (playerLevel) {
    return playerLevel >= minLevel && playerLevel <= maxLevel;
  };
}

const isStarterZone = createLevelGate(1, 10);
const isEndgameRaid = createLevelGate(60, 70);

console.log(isStarterZone(5));
console.log(isStarterZone(25));
console.log(isEndgameRaid(65));
