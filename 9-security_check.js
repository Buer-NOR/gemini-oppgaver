//I denne oppgaven skal du bygge en innloggings- og sikkerhetssjekk som utforsker forskjellen på streng og løs likhet (=== vs. == og !== vs. !=), kombinert med det du allerede kan om lister, tekstbehandling og tilfeldige tall. (Hold deg fortsatt unna if/else – lagre selve sammenligningene som true/false i variabler).

const bannedUsers = ["cheater99", "bot_alex", "spammer"];

const username = "  Admin_User  ";
const userPin = "4820";
const systemPin = 4820;
let numberFailedAttempts = 0;
let securityLevel = null;

const cleanUsername = username.trim().toLowerCase();

const randomBannedUser =
  bannedUsers[Math.floor(Math.random() * bannedUsers.length)];

console.log(randomBannedUser);

const loosePinMatch = userPin == systemPin;
const strictPinMatch = userPin === systemPin;

const strictPinMismatch = userPin !== systemPin;

const zeroVsFalse = numberFailedAttempts == false;

const nullVsUndefined = securityLevel === undefined;

const isNotBanned = cleanUsername !== randomBannedUser;

const isAdmin = cleanUsername === "admin_user";

console.log(`
    Username: ${cleanUsername}
    loosePinMatch: ${loosePinMatch}
    strictPinMatch: ${strictPinMatch}
    strictPinMismatch: ${strictPinMismatch}
    zeroVsFalse: ${zeroVsFalse}
    nullVsUndefined: ${nullVsUndefined}
    User allowed? ${isNotBanned}
    Is user admin? ${isAdmin}
    `);

//loosePinMatch og strictPinMatch gir forskjellige svar siden vi ikke sjekker om det er riktig datatype i loosePinMatch. Jeg tenker jeg ville brukt strictPinMatch i et innlogginsystem da det minimerer risikoen for bugs og feil.
