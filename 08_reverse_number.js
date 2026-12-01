// Program 8: Reverse a given integer
const input = prompt("Enter an integer:");
const number = Number(input);

if (input === null || input.trim() === "" || !Number.isSafeInteger(number)) {
    alert("Please enter a valid integer.");
} else {
    const sign = number < 0 ? "-" : "";
    const reversedDigits = String(Math.abs(number)).split("").reverse().join("");
    const reversedNumber = Number(sign + reversedDigits);

    alert(`The reverse of ${number} is ${reversedNumber}.`);
}
