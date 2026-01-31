function getGradeAndComment(score) {
    if (score < 0 || score > 100) {
        return { grade: "Invalid", comment: "Score must be between 0 and 100" };
    } else if (score >= 90) {
        return { grade: "A", comment: "Outstanding! Keep it up!" };
    } else if (score >= 80) {
        return { grade: "B", comment: "Very good – room to reach A" };
    } else if (score >= 70) {
        return { grade: "C", comment: "Good effort – aim higher next time" };
    } else if (score >= 60) {
        return { grade: "D", comment: "Passing – but needs improvement" };
    } else {
        return { grade: "F", comment: "You need to study more" };
    }
}

console.log(getGradeAndComment(59));
console.log(getGradeAndComment(60));
console.log(getGradeAndComment(89));
console.log(getGradeAndComment(90));
console.log(getGradeAndComment(100));
console.log(getGradeAndComment(-5));
