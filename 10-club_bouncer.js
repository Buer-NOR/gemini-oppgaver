// Her kombinerer du brukerinput fra nettleseren, konvertering fra tekst til tall, ulike konsollmeldinger og if-setninger med det du allerede kan om strenger, lister, streng likhet og tilfeldige tall. (Hold deg kun til rene if-setninger – ingen else eller else if ennå).

const guestName = prompt("Your name:").trim();
const guestAge = parseInt(prompt("Your age:"));

console.log(`
    Name: ${guestName}
    Age: ${guestAge}
    Age next year: ${guestAge + 1}
    `);

const vipGuests = ["alex", "sara", "jonas"];
const luckyVip = vipGuests[Math.floor(Math.random() * vipGuests.length)];

if (guestAge >= 20) {
  console.log("Welcome!");
}

if (guestAge < 20) {
  console.error("Access denied! Too young!");
}

const formattedGuestName = guestName.toLowerCase();

if (formattedGuestName === luckyVip) {
  alert("Congratulations, you get a free VIP table!");
}

const securityRoll = Math.random();

if (securityRoll < 0.3) {
  console.warn("You are selected for a random ID check");
}

if (guestName === "") {
  console.warn("Please enter a name");
}
