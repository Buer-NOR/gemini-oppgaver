// I denne oppgaven skal du bygge tre praktiske hjelpefunksjoner i 24-methods.js for å vaske brukerinput med strengmetoder (.trim(), .toLowerCase(), .slice(), .replace()), oppdatere en lagoppstilling med både muterende og ikke-muterende arraymetoder (.slice(), .shift(), .push(), .splice()), og kombinere .split(), .join() og .toFixed() til et enkelt chatfilter og en treffprosent-kalkulator.

const cleanPlayerTag = (rawInput) => {
  if (typeof rawInput !== "string" || rawInput.trim() === "") {
    return "invalid-player";
  }

  const trimmedPlayerTag = rawInput
    .trim()
    .toLowerCase()
    .slice(0, -3)
    .replace("_", "-");

  return trimmedPlayerTag;
};

console.log(cleanPlayerTag("   Kael_Storm.gg   "));
console.log(cleanPlayerTag(404));

const activeSquad = ["Aria", "Kael", "Bram", "Lyra", "Vex"];

const frontLine = activeSquad.slice(0, 3);

console.log(activeSquad);
console.log(frontLine);

activeSquad.shift();
activeSquad.push("Doran");
activeSquad.splice(1, 1, "Soren", "Mira");

console.log(activeSquad);

function censorWord(sentence, bannedWord) {
  const words = sentence.split(" ");
  for (let i = 0; i < words.length; i++) {
    if (words[i].toLowerCase() === bannedWord.toLowerCase()) {
      words[i] = "***";
    }
  }
  const newSentence = words.join(" ");
  return newSentence;
}

console.log(censorWord("GG EZ noobs in mid lane", "noobs"));

function formatAccuracy(hits, shots) {
  if (typeof hits !== "number" || typeof shots !== "number" || shots <= 0) {
    return "0.0%";
  }

  const accuracy = ((hits / shots) * 100).toFixed(1);

  return `${accuracy}%`;
}

console.log(formatAccuracy(17, 23));
