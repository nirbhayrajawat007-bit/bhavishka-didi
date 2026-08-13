const questions = [

    {
        question: "What do you like most in me?",
        options: [
            "A. Comedy 😂",
            "B. I am always happy 😊",
            "C. Angry 😡",
            "D. All of above ❤️"
        ],
        answer: 3
    },

    {
        question: "What is my favourite food?",
        options: [
            "A. Pizza 🍕",
            "B. Momos 🥟",
            "C. Idli Sambar 🍛",
            "D. Pasta 🍝"
        ],
        answer: 2
    },

    {
        question: "My Best Friend?",
        options: [
            "A. Jatin",
            "B. Vibhor",
            "C. Garv",
            "D. Manendre"
        ],
        answer: 1
    },

    {
        question: "My favourite game?",
        options: [
            "A. Free Fire 🔥",
            "B. BGMI 🎮",
            "C. Minecraft ⛏️",
            "D. No one"
        ],
        answer: 0
    },

    {
        question: "I like?",
        options: [
            "A. Watching YouTube ▶️",
            "B. Movie 🎬",
            "C. Series 📺",
            "D. Playing Games 🎮"
        ],
        answer: 1
    }

];


let currentQuestion = 0;

let score = 0;

let answered = false;


/* =========================
   PAGE SWITCH
========================= */

function showPage(pageId) {

    document.querySelectorAll(".page").forEach(page => {

        page.classList.remove("active");

    });

    document.getElementById(pageId)
        .classList.add("active");

}


/* =========================
   OPEN QUIZ
========================= */

function openQuiz() {

    currentQuestion = 0;

    score = 0;

    showPage("quizPage");

    showQuestion();
}


/* =========================
   SHOW QUESTION
========================= */

function showQuestion() {

    answered = false;

    const q = questions[currentQuestion];


    document.getElementById("questionNumber")
        .innerText =
        `Question ${currentQuestion + 1} of ${questions.length}`;


    document.getElementById("question")
        .innerText = q.question;


    document.getElementById("answerMessage")
        .innerText = "";


    document.getElementById("answerMessage")
        .className = "";


    document.getElementById("scoreText")
        .innerText =
        `Score: ${score}`;


    document.getElementById("nextButton")
        .style.display = "none";


    const options =
        document.getElementById("options");

    options.innerHTML = "";


    q.options.forEach((option, index) => {

        const button =
            document.createElement("button");


        button.className = "option";

        button.innerText = option;


        button.onclick = function () {

            if (answered) return;


            answered = true;

            button.classList.add("selected");


            const message =
                document.getElementById("answerMessage");


            if (index === q.answer) {

                score++;


                message.innerText =
                    "🎉 1 Mark Obtained! ✅";

                message.className =
                    "correct";

            } else {

                message.innerText =
                    "❌ Wrong Answer!";

                message.className =
                    "wrong";
            }


            document.getElementById("scoreText")
                .innerText =
                `Score: ${score}`;


            document.getElementById("nextButton")
                .style.display =
                "inline-block";

        };


        options.appendChild(button);

    });

}


/* =========================
   NEXT QUESTION
========================= */

function nextQuestion() {

    currentQuestion++;


    if (currentQuestion < questions.length) {

        showQuestion();

    } else {

        showQuizResult();

    }

}


/* =========================
   QUIZ RESULT
========================= */

function showQuizResult() {

    const quizBox =
        document.querySelector(".quiz-box");


    quizBox.innerHTML = `

        <div class="big-emoji">🏆</div>

        <p class="subtitle">
            QUIZ COMPLETE
        </p>

        <h1>
            Well Done, Didi! ❤️
        </h1>

        <h2 style="
            font-size: 38px;
            color: #a51f50;
            margin: 25px;
        ">
            Your Score: ${score} / ${questions.length}
        </h2>

        <p style="
            font-size: 19px;
            line-height: 1.7;
        ">
            No matter what the score is,
            you're still the best Didi ever. ❤️
        </p>

        <button
            class="main-button"
            onclick="openLetter()"
        >
            💌 Open Your Letter
        </button>

    `;

}


/* =========================
   LETTER
========================= */

function openLetter() {

    showPage("letterPage");

    createHearts(20);

}


/* =========================
   ONE LAST MEMORY
========================= */

function showMemoryReveal() {

    showPage("revealPage");

}


/* =========================
   REVEAL PHOTO
========================= */

function revealPhoto() {

    const photoBox =
        document.querySelector(".hidden-photo");


    photoBox.classList.add("revealed");


    document.getElementById("revealButton")
        .innerText =
        "❤️ Memory Revealed";


    createHearts(25);


    setTimeout(() => {

        startCountdown();

    }, 3500);

}


/* =========================
   COUNTDOWN
========================= */

function startCountdown() {

    showPage("countdownPage");


    let number = 3;


    const count =
        document.getElementById("countNumber");


    count.innerText = number;


    const timer =
        setInterval(() => {

            number--;


            if (number > 0) {

                count.innerText = number;

                count.style.animation = "none";

                void count.offsetWidth;

                count.style.animation =
                    "countPulse 1s ease";

            } else {

                clearInterval(timer);

                showFinalSurprise();

            }

        }, 1000);

}


/* =========================
   FINAL SURPRISE
========================= */

function showFinalSurprise() {

    showPage("finalPage");


    createHearts(50);


    setInterval(() => {

        createHearts(2);

    }, 800);

}


/* =========================
   FLOATING HEARTS
========================= */

function createHearts(amount) {

    const heartIcons = [
        "❤️",
        "💗",
        "💕",
        "💖",
        "🌸",
        "✨"
    ];


    for (let i = 0; i < amount; i++) {

        const heart =
            document.createElement("div");


        heart.className = "heart";


        heart.innerText =
            heartIcons[
                Math.floor(
                    Math.random() *
                    heartIcons.length
                )
            ];


        heart.style.left =
            Math.random() * 100 + "vw";


        heart.style.fontSize =
            18 + Math.random() * 25 + "px";


        heart.style.animationDuration =
            3 + Math.random() * 4 + "s";


        document.body.appendChild(heart);


        setTimeout(() => {

            heart.remove();

        }, 7000);

    }

}