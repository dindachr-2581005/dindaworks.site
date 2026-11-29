const hasEnoughAttendance = (attendance) => attendance >= 75;

function checkEligibility (attendance, assignment) {
    if (hasEnoughAttendance(attendance) && assignment >= 4) {
        return "eligible";
    } else {
        return "not eligible";
    }
}

console.log("student a: ", checkEligibility(80, 5));
console.log("student b: ", checkEligibility(70,5));