// Program 3: Find the largest among three numbers
const num1 = Number(prompt("Enter the first number:"));
const num2 = Number(prompt("Enter the second number:"));
const num3 = Number(prompt("Enter the third number:"));

if (![num1, num2, num3].every(Number.isFinite)) {
    alert("Please enter three valid numbers.");
} else {
    const largest = Math.max(num1, num2, num3);
    alert(`The largest number is ${largest}.`);
}
