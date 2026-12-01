// Program 6: Print the multiplication table of a number
const number = Number(prompt("Enter a number:"));

if (!Number.isFinite(number)) {
    alert("Please enter a valid number.");
} else {
    let table = `Multiplication table of ${number}:\n`;

    for (let i = 1; i <= 10; i++) {
        table += `${number} x ${i} = ${number * i}\n`;
    }

    alert(table);
}
