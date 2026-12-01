// Program 2: Check whether a number is even or odd
const number = Number(prompt("Enter an integer:"));

if (!Number.isInteger(number)) {
    alert("Please enter a valid integer.");
} else if (number % 2 === 0) {
    alert(`${number} is an even number.`);
} else {
    alert(`${number} is an odd number.`);
}
