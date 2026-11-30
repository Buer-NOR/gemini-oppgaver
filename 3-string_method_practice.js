// Oppgave: String Method Practice

const username = "  BuerNOR  ";
const favoriteGame = "rOcKeT lEaGuE";
const message = "javascript is fun";

console.log(username.trim());
console.log(favoriteGame.toUpperCase());
console.log(favoriteGame.toLowerCase());

const cleanUsername = username.trim();

console.log(cleanUsername);

const messageUpperCase = message.toUpperCase();

console.log(messageUpperCase);

const cleanUpperUsername = username.trim().toUpperCase();

console.log(cleanUpperUsername);

// Forståelse:
// 1. username endres ikke når man bruker trim() siden en string er immutable
// 2. message.toUpperCase mangler (), alle methods krever ()
// 3. Det er mulig å chaine methods
