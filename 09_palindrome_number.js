// Program 9: Check whether a number is a palindrome
const input = prompt("Enter a whole number:");
const number = Number(input);

if (input === null || input.trim() === "" || !Number.isSafeInteger(number) || number < 0) {
    alert("Please enter a valid non-negative integer.");
} else {
    const original = String(number);
    const reversed = original.split("").reverse().join("");

    alert(original === reversed
        ? `${number} is a palindrome number.`
        : `${number} is not a palindrome number.`);
}
