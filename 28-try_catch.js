// Bruk try og catch til å fange opp kjøretidsfeil slik at én ugyldig verdi ikke krasjer hele skriptet. Lag en funksjon som trygt gjør om tekst til store bokstaver uten å stoppe på feil datatyper, beskytt en for-løkke slik at den hopper over ødelagte verdier i en array og fortsetter videre, og bygg en høyereordens funksjon som kjører andre funksjoner trygt.

function safeYell(message) {
  try {
    return `${message.trim().toUpperCase()}!`;
  } catch (e) {
    console.log(`Caught error: ${e.message}`);
    return null;
  }
}

console.log(safeYell("  for the horde  "));

console.log(safeYell(42));

console.log(safeYell(null));

const rawLoot = [
  "  epic sword  ",
  null,
  "healing potion",
  123,
  "  dragon scale  ",
];

function cleanLootList(items) {
  if (!Array.isArray(items)) {
    return [];
  }

  const cleaned = [];

  for (const item of items) {
    try {
      cleaned.push(item.trim().toUpperCase());
    } catch (e) {
      console.log("Skipped invalid loot item");
    }
  }

  return cleaned;
}

console.log(cleanLootList(rawLoot));
console.log("Loot scan complete!");

function runSafely(taskFunc) {
  try {
    taskFunc();
    return true;
  } catch (error) {
    console.log(`Task failed: ${error.message}`);
    return false;
  }
}

function validQuest() {
  console.log("Quest Completed!");
}

function brokenQuest() {
  console.log(broken);
}

console.log(runSafely(validQuest));

console.log(runSafely(brokenQuest));

console.log("Program finished without crashing!");
