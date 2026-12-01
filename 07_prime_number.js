// Program 7: Check whether a number is prime
const number = Number(prompt("Enter an integer:"));

if (!Number.isInteger(number)) {
    alert("Please enter a valid integer.");
} else if (number <= 1) {
    alert(`${number} is not a prime number.`);
} else {
    let isPrime = true;

    for (let i = 2; i <= Math.sqrt(number); i++) {
        if (number % i === 0) {
            isPrime = false;
            break;
        }
    }

    alert(isPrime
        ? `${number} is a prime number.`
        : `${number} is not a prime number.`);
}
