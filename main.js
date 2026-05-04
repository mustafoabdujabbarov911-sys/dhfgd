let score = 0;
let highScore = localStorage.getItem("11111111111111111111111111111") || 0;

document.getElementById("highScore").innerText = highScore;
console.log(    document.getElementById("timer"))

let time =10;
let timer = setInterval(updateTimer, 1000);

function updateTimer() {
    time = time-1;
    document.getElementById("timer").innerText = 
        "00:" + (time < 10 ? "0" + time : time);

    if (time <= 0) {
        clearInterval(timer);
        endGame();
    }
}

function generateQuestion() {
    let a = Math.floor(Math.random() * 20) + 1;
    let b = Math.floor(Math.random() * 20) + 1;

    let op = Math.random() > 0.5 ? "+" : "-";
    let correct = op === "+" ? a + b : a - b;

    document.getElementById("question").innerText = `${a} ${op} ${b} =`;
    return correct;
}

let correctAnswer = generateQuestion();

document.getElementById("answer").addEventListener("keyup", function(e){
    if (e.key === "Enter") {
        if (Number(this.value) === correctAnswer) {
            score++;
            document.getElementById("score").innerText = score;
        }
        this.value = "";
        correctAnswer = generateQuestion();
    }
});

function endGame() {
    if (score > highScore) {
        localStorage.setItem("highScore", score);
    }
    alert("O'yin tugadi! Score: " + score);
    location.reload();
}

