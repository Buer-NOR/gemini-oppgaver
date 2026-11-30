//Nå har du alle de fem grunnleggende primitivene i JavaScript på plass (Number, String, Boolean, null og undefined). I denne oppgaven skal du simulere en innloggings- og spilløkt der variabler endrer tilstand underveis.

let activeServer;
let currentUser = null;
let selectedArena = null;

console.log(typeof activeServer); //undefined, activeUser har ingen definert verdi.
console.log(typeof currentUser); //object. null er et object. null er en verdi definert med vilje.

currentUser = "  storm_walker  ";
const formattedUser = currentUser.trim().replace("_", " ").toUpperCase();

activeServer = "EU-North-01";

const invalidChar = activeServer[50];

console.log(invalidChar);

selectedArena = "Cyber Dome";
const serverRegion = activeServer.slice(0, 2);

const sessionStatus = `Bruker: ${formattedUser} | Server: ${activeServer} (${serverRegion}) | Arena: ${selectedArena}`;

console.log(sessionStatus);

currentUser = null;
selectedArena = null;

console.log(`Aktiv bruker etter utlogging: ${currentUser}`);

//invalidChar prøver å hente ut index 50 fra en string. Denne indexen finnes ikke og JavaScript vet ikke hva det er, derfor blir den undefined. currentUser er noe vi med vilje har satt til null, JavaScript vet da at det er null og ikke undefined.
