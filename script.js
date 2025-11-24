// №1
let price = 599.99;
let number = 3;
let delivery = 250;

let cost = (price * number) + delivery;

let totalCost = cost.toFixed(2);

let resultType = typeof totalCost;

console.log(totalCost);
console.log(resultType);

// №2

let number1 = 42;
let number2 = 53;

let isEven1 = number1 % 2 === 0;

let isEven2 = number2 % 2 === 0;

console.log(`Четное ли количество для числа ${number1}: ${isEven1}`);
console.log(`Четное ли количество для числа ${number2}: ${isEven2}`);

// №3

let randomDecimal = Math.random();

let randomNumber = randomDecimal * 100 + 1;

let orderID = Math.floor(randomNumber);

if (orderID >= 1 && orderID <= 100) {
  console.log(orderID);
} else {
  console.log('анлак');
}

// №4

let transactionID = 999999999999n;

let incrementedID = transactionID + 1n;

let resultType2 = typeof incrementedID;

console.log(transactionID);
console.log(incrementedID);
console.log(resultType2);

// №5

let question = "Are you ready?";
let answer = "yes!";


const dialog = `${question}\n${answer.toUpperCase()}`;

const Length = dialog.length;

console.log(dialog);
console.log(Length);
