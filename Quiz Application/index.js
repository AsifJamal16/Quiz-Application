let questionEl = document.getElementById("question");
let optionsEl = document.getElementById("options");
let nextBtn = document.getElementById("nextBtn");
let prevBtn = document.getElementById("prevBtn");
let retryBtn = document.getElementById("retryBtn");
let scoreEl = document.getElementById("score");
let qNav = document.getElementById("qNav");

let questions = [];
let currentIndex = 0;
let answers = [];

fetch("https://opentdb.com/api.php?amount=20&type=multiple")
.then(res => res.json())
.then(data => {
    questions = data.results;
    answers = new Array(questions.length).fill(null);
    createNav();
    showQuestion();
});

function createNav(){
    qNav.innerHTML = "";
    questions.forEach((_, i) => {
        let btn = document.createElement("button");
        btn.innerText = i + 1;
        btn.onclick = () => {
            currentIndex = i;
            showQuestion();
        };
        qNav.appendChild(btn);
    });
}

function showQuestion(){
    optionsEl.innerHTML = "";
    scoreEl.innerHTML = "";

    let q = questions[currentIndex];
    questionEl.innerHTML = q.question;

    [...qNav.children].forEach(btn => btn.classList.remove("active"));
    qNav.children[currentIndex].classList.add("active");

    let opts = [...q.incorrect_answers, q.correct_answer];
    opts.sort(() => Math.random() - 0.5);

    opts.forEach(opt => {
        let div = document.createElement("div");
        div.className = "option";
        div.innerHTML = opt;

        if(answers[currentIndex] === opt){
            div.classList.add("selected");
        }

        div.onclick = () => {
            answers[currentIndex] = opt;
            showQuestion();
        };
        optionsEl.appendChild(div);
    });

    prevBtn.disabled = currentIndex === 0;
    nextBtn.innerText = currentIndex === questions.length - 1 ? "finish" : "next";
}

nextBtn.onclick = () => {
    if(currentIndex === questions.length - 1){
        finishQuiz();
    }else{
        currentIndex++;
        showQuestion();
    }
};

prevBtn.onclick = () => {
    currentIndex--;
    showQuestion();
};

function finishQuiz(){
    let score = 0;
    answers.forEach((ans, i) => {
        if(ans === questions[i].correct_answer){
            score++;
        }
    });

    questionEl.innerHTML = "quiz completed 🎉";
    optionsEl.innerHTML = "";
    qNav.innerHTML = "";
    prevBtn.style.display = "none";
    nextBtn.style.display = "none";
    retryBtn.style.display = "block";
    scoreEl.innerHTML = `your score: ${score} / ${questions.length}`;
}

retryBtn.onclick = () => {
    location.reload();
};