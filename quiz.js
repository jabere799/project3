let questions = [
    {
        q: "ما هي عاصمة فرنسا؟",
        answers: ["لندن", "باريس", "روما"],
        correct: 1
    },
    {
        q: "كم عدد كواكب المجموعة الشمسية؟",
        answers: ["7", "8", "9"],
        correct: 1
    },
    {
        q: "أكبر محيط في العالم؟",
        answers: ["الأطلسي", "الهندي", "الهادئ"],
        correct: 2
    }
];

let index = 0;
let score = 0;

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const resultEl = document.getElementById("result");
const nextBtn = document.getElementById("nextBtn");

function loadQuestion() {
    const q = questions[index];
    questionEl.innerText = q.q;

    answersEl.innerHTML = "";
    q.answers.forEach((ans, i) => {
        const btn = document.createElement("button");
        btn.innerText = ans;
        btn.onclick = () => chooseAnswer(i);
        answersEl.appendChild(btn);
    });
}

function chooseAnswer(i) {
    if (i === questions[index].correct) score++;
    nextBtn.disabled = false;
}

nextBtn.onclick = () => {
    index++;
    if (index < questions.length) {
        nextBtn.disabled = true;
        loadQuestion();
    } else {
        questionEl.innerText = "انتهى الاختبار!";
        answersEl.innerHTML = "";
        nextBtn.style.display = "none";
        resultEl.innerText = `نتيجتك: ${score} من ${questions.length}`;
    }
};

nextBtn.disabled = true;
loadQuestion();
