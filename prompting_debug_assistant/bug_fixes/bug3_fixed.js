function calculateAverage(scores) {
    if (scores.length === 0) {
        return 0;
    }
    let total = 0;
    for (let i = 0; i < scores.length; i++) {
        total += scores[i];
    }
    return total / scores.length;
}

const studentScores = [80, 90, 70, 100];
console.log("Average:", calculateAverage(studentScores));
