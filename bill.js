// Split a bill into whole-number shares and show the remainder.
const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);
const remainder = bill % friends;
const sharePerFriend = Math.floor(bill / friends);

console.log(`Bill: ${bill}`);
console.log(`Friends: ${friends}`);
console.log(`Whole share per friend: ${sharePerFriend}`);
console.log(`Remainder: ${remainder}`);

if (friends % 2 === 0) {
  console.log("The number of friends is even.");
} else {
  console.log("The number of friends is odd.");
}

if (wallet >= sharePerFriend && bill > 0) {
  console.log("The wallet has enough money for one share, and the bill is greater than 0.");
} else {
  console.log("The wallet does not have enough money for one share, or the bill is not greater than 0.");
}

console.log(`Number("ten"): ${Number("ten")}`);
// Number("ten") prints NaN because "ten" is not a numeric string.
