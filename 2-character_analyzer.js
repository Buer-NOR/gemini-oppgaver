// Oppgave: Character Analyzer

const firstName = "Fredrik";
const lastName = "Buer";
const favoriteGame = "Rocket League";

console.log(firstName[0]);
console.log(firstName[2]);
console.log(lastName[1]);
console.log(favoriteGame[12]);

const firstNameLength = firstName.length;

console.log(firstNameLength);

const lastNameLength = lastName.length;

console.log(lastNameLength);

const favoriteGameLength = favoriteGame.length;

console.log(favoriteGameLength);

const fullName = firstName + " " + lastName;

console.log(fullName);

const result = 10 + "5";

console.log(result);

console.log(typeof result);

let game = "Rocket League";

game[0] = "B";

console.log(game); //Siden strings er immutable så er det ikke mulig å endre enkelt bokstaver.
