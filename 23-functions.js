// Her får du tre praktiske oppgaver som trener deg i alt du har gått gjennom om funksjoner: både vanlig function-syntaks og arrow functions, flere parametere, lokalt scope, tidlig return for å sjekke ugyldig input, og det å fange opp og gjenbruke returverdier. (Viktig: Ingen av funksjonene skal bruke console.log() inni seg – de skal sende svaret ut med return, så logger du resultatet på utsiden.)

function rollDie(sides) {
  if (typeof sides !== "number" || sides < 2) {
    return false;
  }
  return Math.floor(Math.random() * sides) + 1;
}

const rollDieSix = rollDie(6);
const rollDieTwenty = rollDie(20);
const rollDieSixString = rollDie("Six");
const doubleRoll = rollDie(6) + rollDie(6);

console.log(rollDieSix);
console.log(rollDieTwenty);
console.log(rollDieSixString);
console.log(doubleRoll);

const repeatText = (text, times) => {
  if (typeof text !== "string" || typeof times !== "number" || times <= 0) {
    return "";
  }
  let result = "";
  for (let i = 0; i < times; i++) {
    result += text;
  }
  return result;
};

console.log(repeatText("Kode! ", 4));

console.log(repeatText(4, "Kode! "));

function calculateAverage(scores) {
  if (scores.length === 0) {
    return 0;
  }
  let total = 0;
  for (const score of scores) {
    total += score;
  }
  return total / scores.length;
}

function createPlayerReport(playerName, scores) {
  const avg = calculateAverage(scores);
  return {
    player: playerName,
    matches: scores.length,
    averageScore: avg,
  };
}

const kdaScores = [12, 8, 15, 10, 20];

const test = createPlayerReport("Kael", kdaScores);

console.log(test);
