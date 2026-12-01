// Program 4: Check whether a year is a leap year
const year = Number(prompt("Enter a year:"));

if (!Number.isInteger(year) || year <= 0) {
    alert("Please enter a valid positive year.");
} else if ((year % 400 === 0) || (year % 4 === 0 && year % 100 !== 0)) {
    alert(`${year} is a leap year.`);
} else {
    alert(`${year} is not a leap year.`);
}
