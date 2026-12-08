const mainBag = ["Torch", "Health Potion", "Iron Sword", "Rope"];
const lootBag = ["Gold Coin", "Magic Ring", "Lockpick"];

const allItems = mainBag.concat(lootBag);

console.log(allItems);

const searchItem = prompt("Which item do you want to search for?").trim();

if (allItems.includes(searchItem)) {
  console.log(`Item was found at index ${allItems.indexOf(searchItem)}`);
} else {
  console.warn("Item is not in the bag");
}
