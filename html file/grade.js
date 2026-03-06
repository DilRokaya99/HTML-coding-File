let marks = prompt("Enter marks:");

// Convert marks to a number
marks = parseFloat(marks);

let grade;

if (!isNaN(marks)) {
    if (marks >= 80 && marks <= 100) {
        grade = "A";
    } else if (marks >= 70 && marks <= 79) {
        grade = "B";
    } else if (marks >= 60 && marks <= 69) {
        grade = "C";
    } else if (marks >= 50 && marks <= 59) {
        grade = "D";
    } else {
        grade = "FAIL";
    }

    console.log("According to your scores, your grade is:", grade);
} else {
    console.log("Invalid input. Please enter a valid number.");
}
