// I denne oppgaven (25-scope_and_expressions.js) skal du teste hvordan synligheten til variabler fungerer i praksis: hvordan lokale variabler i en funksjon «skygger» over ytre variabler uten å endre dem, hvordan lexical scope lar en indre funksjon lese data fra foreldrefunksjonen, hvordan block scope styrer variabler i løkker og if-blokker, og hvordan du lagrer en navnløs funksjon i en variabel med en function expression.

const realm = "Azeroth";

function exploreZone() {
  const realm = "Outland";
  console.log(`Inside exploreZone: ${realm}`);
  const subZone = "Nagrand";
  function scoutArea() {
    console.log(`Scouting ${subZone} (${realm})`);
  }
  scoutArea();
}

exploreZone();
console.log(realm);

function findHighestCrit(hits) {
  if (hits.length === 0) {
    return 0;
  }

  let highest = hits[0];

  for (const hit of hits) {
    if (hit > highest) {
      const status = "New critical record!";
      highest = hit;

      console.log(`${status} ${highest}`);
    }
  }

  return highest;
}

console.log(findHighestCrit([420, 890, 1250, 610, 542, 1655]));

const calculateGoldShare = function (totalGold, partySize) {
  if (
    typeof totalGold !== "number" ||
    typeof partySize !== "number" ||
    partySize <= 0
  ) {
    return 0;
  }

  return Math.floor(totalGold / partySize);
};

console.log(calculateGoldShare(1450, 4));
