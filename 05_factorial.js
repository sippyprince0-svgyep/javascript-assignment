// Program 5: Calculate the factorial of a number
const number = Number(prompt("Enter a non-negative integer:"));

if (!Number.isInteger(number) || number < 0) {
    alert("Please enter a non-negative integer.");
} else {
    let factorial = 1;

    for (let i = 1; i <= number; i++) {
        factorial *= i;
    }

    alert(`The factorial of ${number} is ${factorial}.`);
}
