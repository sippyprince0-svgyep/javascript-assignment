// Program 1: Addition, subtraction, multiplication and division
const num1 = Number(prompt("Enter the first number:"));
const num2 = Number(prompt("Enter the second number:"));

if (!Number.isFinite(num1) || !Number.isFinite(num2)) {
    alert("Please enter valid numbers.");
} else {
    const addition = num1 + num2;
    const subtraction = num1 - num2;
    const multiplication = num1 * num2;
    const division = num2 !== 0 ? num1 / num2 : "Cannot divide by zero";

    alert(
        `Addition: ${addition}\n` +
        `Subtraction: ${subtraction}\n` +
        `Multiplication: ${multiplication}\n` +
        `Division: ${division}`
    );
}
