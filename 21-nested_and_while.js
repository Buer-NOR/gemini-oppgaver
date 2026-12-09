// Her får du tre praktiske deloppgaver i samme fil som dekker alt fra de siste videoene: nøstede løkker på 2D-arrays, baklengs iterering og streng-iterering med for...of, samt et komplett gjettespill med input-validering, while (true) og break.

const squadGroups = [
  ["Aria", "Kael", "Bram"],
  ["Lyra", "Doran", "Soren", "Mira"],
  ["Talia", "Vex", "Orin"],
];

let groupNumber = 1;

for (const group of squadGroups) {
  console.log(`--- Group ${groupNumber} ---`);
  for (const member of group) {
    console.log(member);
  }
  groupNumber++;
}

const patchNotes = ["Bug fixes", "New map", "Weapon balance", "Ranked season"];

for (let i = patchNotes.length - 1; i >= 0; i--) {
  console.log(patchNotes[i]);
}

const secretMessage = "CodeX_2026_Ready!";

let uppercaseCount = 0;

for (const char of secretMessage) {
  if (char >= "A" && char <= "Z") {
    uppercaseCount++;
  }
}

console.log(uppercaseCount);

let maxCode = parseInt(prompt("What is the max number?"));

while (!maxCode) {
  maxCode = parseInt(prompt("What is the max number?"));
}

const secretCode = Math.floor(Math.random() * maxCode) + 1;

let guess = prompt("What is your guess?");
let attempts = 0;

while (true) {
  if (guess.trim().toLowerCase() === "q") {
    console.log("Game aborted");
    break;
  }

  const parsedGuess = parseInt(guess);

  if (parsedGuess === secretCode) {
    attempts++;
    console.log(
      `Congratulations! Number ${parsedGuess} is the secret code. Total attempts was ${attempts}`,
    );
    break;
  } else if (parsedGuess > secretCode) {
    attempts++;
    guess = prompt(`Number is lower than ${parsedGuess}. Try again!`);
  } else if (parsedGuess < secretCode) {
    attempts++;
    guess = prompt(`Number is higher than ${parsedGuess}. Try again!`);
  } else {
    guess = prompt(
      `${guess} is not a valid number. Try again or enter q to quit!`,
    );
  }
}
