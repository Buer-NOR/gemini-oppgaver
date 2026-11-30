const maps = ["dust2", "mirage", "inferno", "nuke"];

console.log(maps, maps.length);

const selectedMap = maps[Math.floor(Math.random() * maps.length)];

const formattedMap = selectedMap.toUpperCase();

console.log(formattedMap);

const playerTag = "  shadow_fox  ";
const playerAge = 18;
const minAge = 18;
let playerRating = 1420;
const requiredRating = 1500;
let pingMs = 42;
const maxPing = 60;

playerRating += 95;

const isOldEnough = playerAge >= minAge;
const hasEnoughRating = playerRating > requiredRating;
const hasLowPing = pingMs <= maxPing;

const unicodeCheck = "B" < "a";

console.log(unicodeCheck); //"B" er unicode 042 men "a" er unicode 061 derfor vil dette bli true

const formattedPlayerName = playerTag.trim().replace("_", " ");

console.log(`
    Player: ${formattedPlayerName}
    Map: ${formattedMap}
    Rating: ${playerRating}
    Player is old enough? ${isOldEnough}
    Player has enough rating? ${hasEnoughRating}
    Player's ping is low enough? ${hasLowPing}
    `);

console.log(maps[maps.length - 1]);
