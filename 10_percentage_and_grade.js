// Program 10: Calculate percentage and grade from five subjects
// Assumption: Each subject is marked out of 100.
// Grade scale: A+ = 90-100, A = 80-89, B = 70-79,
// C = 60-69, D = 50-59, E = 40-49, F = below 40.

let total = 0;
let validMarks = true;

for (let i = 1; i <= 5; i++) {
    const marks = Number(prompt(`Enter marks for subject ${i} (out of 100):`));

    if (!Number.isFinite(marks) || marks < 0 || marks > 100) {
        validMarks = false;
        break;
    }

    total += marks;
}

if (!validMarks) {
    alert("Invalid marks. Enter a number from 0 to 100 for each subject.");
} else {
    const percentage = total / 5;
    let grade;

    if (percentage >= 90) {
        grade = "A+";
    } else if (percentage >= 80) {
        grade = "A";
    } else if (percentage >= 70) {
        grade = "B";
    } else if (percentage >= 60) {
        grade = "C";
    } else if (percentage >= 50) {
        grade = "D";
    } else if (percentage >= 40) {
        grade = "E";
    } else {
        grade = "F";
    }

    alert(
        `Total marks: ${total} / 500\n` +
        `Percentage: ${percentage.toFixed(2)}%\n` +
        `Grade: ${grade}`
    );
}
