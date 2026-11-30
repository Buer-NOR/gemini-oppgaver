// Du skal lage et registreringsskript for en gaming-klan. Poenget med nøstede betingelser her er at programmet sjekker ett krav av gangen og stopper ved første feil, slik at brukeren bare får én tydelig tilbakemelding i stedet for flere motstridende beskjeder samtidig.

const username = prompt("Ditt brukernavn:");

if (username.length >= 4) {
  if (username.indexOf(" ") === -1) {
    console.log("Valid username");
  } else {
    console.error("Username cannot contain any spaces!");
  }
} else {
  console.error("Username must contain at least 4 characters!");
}

const clanInvite = prompt("Enter clan invite code:").toLowerCase();

if (clanInvite === "nordic26") {
  const userAge = parseInt(prompt("Hva er din alder?"));
  if (userAge < 16) {
    console.warn("You are placed on the junior academy team");
  } else if (userAge < 100) {
    const roles = ["Entry Fragger", "Support", "IGL"];
    console.log(
      `Velkommen til laget ${username}! Din rolle er ${roles[Math.floor(Math.random() * roles.length)]}`,
    );
    if (username.toLowerCase().indexOf("pro") !== -1) {
      alert("You are a verified pro gamer!");
    }
  } else {
    console.error("Age must be a valig numer under 100");
  }
} else {
  console.error("Invalid invite code");
}
