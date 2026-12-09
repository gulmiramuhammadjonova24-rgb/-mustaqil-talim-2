// Test savollari bazasi
const quizData = [
    {
        question: "1. Qaysi biri kuchli va xavfsiz parol hisoblanadi?",
        options: ["12345678", "password", "P@ssw0rd!2026#", "ism1995"],
        correct: 2
    },
    {
        question: "2. Phishing (Fishing) hujumi nima?",
        options: [
            "Kompyuter virusini tozalash usuli",
            "Soxta havolalar orqali shaxsiy ma'lumotlarni o'g'irlash",
            "Internet tezligini oshirish",
            "Parolni tiklash jarayoni"
        ],
        correct: 1
    },
    {
        question: "3. Firewall (Tarmoq ekrani) vazifasi nima?",
        options: [
            "Kompüterning qizishini oldini olish",
            "Tarmoq trafigini nazorat qilish va ruxsatsiz kirishdan saqlash",
            "Fayllarni arxivlash",
            "Monitor yorqinligini boshqarish"
        ],
        correct: 1
    }
];

let currentQuiz = 0;
let score = 0;

const questionEl = document.getElementById("question-text");
const optionsEl = document.getElementById("options-container");
const nextBtn = document.getElementById("next-btn");
const quizContainer = document.getElementById("quiz");

function loadQuiz() {
    const currentQuizData = quizData[currentQuiz];
    questionEl.innerText = currentQuizData.question;

    optionsEl.innerHTML = "";
    currentQuizData.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.innerText = option;
        button.classList.add("option-btn");
        button.addEventListener("click", () => selectOption(index, button));
        optionsEl.appendChild(button);
    });
}

function selectOption(selectedIndex, selectedButton) {
    const currentQuizData = quizData[currentQuiz];
    const buttons = document.querySelectorAll(".option-btn");

    // Barcha tugmalarni o'chirib qo'yish (boshqa bosib bo'lmasligi uchun)
    buttons.forEach((btn, index) => {
        btn.disabled = true;
        if (index === currentQuizData.correct) {
            btn.style.backgroundColor = "#22c55e"; // To'g'ri javob yashil rangda
            btn.style.borderColor = "#22c55e";
        } else if (index === selectedIndex) {
            btn.style.backgroundColor = "#ef4444"; // Noto'g'ri tanlangan javob qizil
            btn.style.borderColor = "#ef4444";
        }
    });

    if (selectedIndex === currentQuizData.correct) {
        score++;
    }

    nextBtn.style.display = "block";
}

nextBtn.addEventListener("click", () => {
    currentQuiz++;
    if (currentQuiz < quizData.length) {
        loadQuiz();
        nextBtn.style.display = "none";
    } else {
        quizContainer.innerHTML =
            <div class="result-box">
                <h2>Test yakunlandi! 🎉</h2>
                <p style="color: #f1f5f9; margin: 15px 0;">Siz ${quizData.length} ta savoldan ${score} ta to'g'ri javob topdingiz.</p>
                <button class="btn" onclick="location.reload()">Qaytadan boshlash</button>
            </div>
            ;
    }
});

// Sahifa yuklanganda testni boshlash
if (questionEl) {
    loa
    // jQuery tayyor bo'lgandan keyin ishga tushadi
    $(document).ready(function () {

        // 1-misol: Bosh sahifadagi logo ustiga bosganda xabar chiqishi
        $(".logo").click(function () {
            alert("KiberTalim akademiyasiga xush kelibsiz! Xavfsizlikni birgalikda o'rganamiz 🛡️");
        });

        // 2-misol: Kurs kartochkalariga sichqoncha borganda ularni kattalashtirish (animatsiya)
        $(".course-card").hover(
            function () {
                // Sichqoncha kelganda
                $(this).css("border-color", "#38bdf8");
            },
            function () {
                // Sichqoncha ketganda
                $(this).css("border-color", "#334155");
            }
        );

