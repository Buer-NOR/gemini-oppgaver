// Her skal du administrere køen og lagoppstillingen til en dungeon-gruppe. Målet er å øve på å opprette arrays, hente ut og endre verdier via indeks, bruke .length, og flytte spillere inn og ut av begge ender med .push(), .pop(), .shift() og .unshift().

const party = ["Kael", "Lyra", "Thorn", "Vex_feil"];

party[3] = "Vex";

console.log(party[0]);
console.log(party[2]);
console.log(party.length);

const newPlayer = prompt("What is the players username?");

if (!newPlayer) {
  console.error("Fill inn username!");
} else {
  const trimmedPlayer = newPlayer.trim();
  party.push(trimmedPlayer);
}

const enteredPlayer = party.shift();

console.log(`${enteredPlayer} has entered the dungeon`);
console.log(party);

const healerName = prompt("What is the name of the healer?");

if (!healerName) {
  console.error("Fill inn healers name!");
} else {
  const trimmedHealer = healerName.trim();
  party.unshift(trimmedHealer);
}

console.log(party);

const removedPlayer = party.pop();

console.log(`Player ${removedPlayer} has been removed from the party`);

console.log(party);

console.log(`First players first letter is ${party[0][0]}`);

console.log(party[50]);
