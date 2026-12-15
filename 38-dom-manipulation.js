// I denne oppgaven setter du sammen DOM-utvelgelse (getElementById, querySelector, querySelectorAll), tekst- og HTML-endring (innerText, textContent, innerHTML) og attributter (getAttribute, setAttribute og direkte egenskaper) på en ekte nettside.

document.getElementById("board-title").innerText = "Horde Raid-oversikt";

console.log(document.querySelector("#status-msg").innerText);
console.log(document.querySelector("#status-msg").textContent);

document.querySelector(".quest-summary").innerHTML +=
  " <strong>Bonus: Dobbel XP!</strong>";

const allPlayers = document.querySelectorAll("#roster-list li");

for (const player of allPlayers) {
  player.innerText += " - Klar";
}

const logo = document.querySelector("#hero-avatar");

console.log(logo.getAttribute("src"));

logo.src = "https://placehold.co/120x120/5c1616/ffffff?text=Warlock";
logo.alt = "Warlock logo";

const guideLink = document.querySelector("#guide-link");

console.log(guideLink.getAttribute("href"));
console.log(guideLink.href);

guideLink.setAttribute("href", "https://www.wowhead.com");

document.querySelector('input[type="text"]');

const textInput = document.querySelector('input[type="text"]');
textInput.type = "password";
