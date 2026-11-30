//Nå slipper du endelig å styre med + " " + for å sette sammen tekst og variabler! I denne oppgaven skal du lage en kvitteringsgenerator ved å bruke template literals (`...` og ${...}), kombinert med string-metodene og matteoperatorene du kan fra før.

const taxRate = 0.25;
const rawStoreName = "   nordic tech store   ";
const rawCustomer = "  alex_berg  ";
const item1Name = "Mechanical Keyboard";
const item1Price = 899;
let item1Qty = 1;
const item2Name = "USB-C Cable";
const item2Price = 149;
let item2Qty = 3;

item1Qty++;

const storeName = rawStoreName.trim().toUpperCase();
const customerName = rawCustomer.trim().replace("_", " ");
const subtotal = item1Price * item1Qty + item2Price * item2Qty;
const taxAmount = subtotal * taxRate;
const totalPrice = subtotal + taxAmount;

const item1Line = `${item1Qty}x ${item1Name.toUpperCase()} - ${item1Price * item1Qty} kr`;
const item2Line = `${item2Qty}x ${item2Name.toUpperCase()} - ${item2Price * item2Qty} kr`;

const divider = "=".repeat(35);

const orderCode = `${storeName.slice(0, 3) + customerName.length}`;

const receipt = `${orderCode}
${storeName}
${divider}
${customerName}
${divider}
${item1Line}
${divider}
${item2Line}
${divider}
Subtotal ${subtotal}
${divider}
Tax ${taxAmount}
${divider}
Total ${totalPrice}`;

console.log(receipt);
