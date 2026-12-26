
let selectedGrade = localStorage.getItem("selectedGrade") || "5";
let neBucks = Number(localStorage.getItem("neBucks")) || 250;

let currentSubject = null;
let currentLesson = null;

const programs = {
  1: ["Счёт до 20", "Алфавит", "Животные"],
  2: ["Сложение и вычитание", "Части речи", "Цвета на английском"],
  3: ["Таблица умножения", "Предложения", "Природа"],
  4: ["Деление", "Падежи", "Планета Земля"],
  5: ["Дроби", "Части речи", "Present Simple", "Древний мир"],
  6: ["Проценты", "Орфография", "Past Simple", "Клетка"],
  7: ["Уравнения", "Физические величины", "Средние века"],
  8: ["Квадратные уравнения", "Химические реакции", "Электричество"],
  9: ["Функции", "Генетика", "История России"],
  10: ["Тригонометрия", "Молекулярная биология", "Органическая химия"],
  11: ["Производные", "Интегралы", "Подготовка к экзаменам"]
};

const subjectInfo = [
  ["Математика", "📐"],
  ["Русский язык", "📚"],
  ["Английский", "🇬🇧"],
  ["Физика", "⚛️"],
  ["Химия", "🧪"],
  ["Биология", "🌱"],
  ["География", "🌍"],
  ["История", "🏛️"],
  ["Литература", "📖"],
  ["Программирование", "💻"]
];

let subjects = [];

function buildSubjects() {
  const grade = Number(selectedGrade);

  subjects = subjectInfo.map((item, index) => ({
    name: item[0],
    emoji: item[1],
    lessons: [
      programs[grade][index % programs[grade].length],
      programs[grade][(index + 1) % programs[grade].length],
      programs[grade][(index + 2) % programs[grade].length]
    ]
  }));
}

function updateCoins() {
  document.getElementById("coinBalance").textContent = neBucks;
  localStorage.setItem("neBucks", neBucks);
}

function renderSubjects() {
  const container = document.getElementById("subjects");

  container.innerHTML = subjects.map((subject, index) => `
    <div class="subject" onclick="openSubject(${index})">
      <div class="emoji">${subject.emoji}</div>
      <h3>${subject.name}</h3>
      <small>${subject.lessons.length} урока</small>
    </div>
  `).join("");
}

function openSubject(index) {
  currentSubject = subjects[index];

  document.getElementById("home").hidden = true;
  document.getElementById("lessons").hidden = false;
  document.getElementById("lessonPage").hidden = true;
  document.getElementById("extraPage").hidden = true;

  document.getElementById("subjectTitle").textContent =
    currentSubject.name;

  document.getElementById("lessonList").innerHTML =
    currentSubject.lessons.map((lesson, index) => `
      <div class="lesson-item" onclick="openLesson(${index})">
        📘 ${lesson} →
      </div>
    `).join("");
}

function openLesson(index) {
  currentLesson = currentSubject.lessons[index];

  document.getElementById("lessons").hidden = true;
  document.getElementById("lessonPage").hidden = false;

  document.getElementById("lessonTitle").textContent = currentLesson;

  document.getElementById("lessonContent").innerHTML = `
    <h3>📚 ${currentLesson}</h3>
    <p>Добро пожаловать на урок НЕУЧИ.РУ!</p>
    <p>Твой класс: ${selectedGrade}</p>
    <button onclick="completeLesson()">Завершить урок</button>
  `;
}

function completeLesson() {
  neBucks += 10;
  updateCoins();

  document.getElementById("lessonContent").innerHTML = `
    <h2>🎉 Урок завершён!</h2>
    <p>Ты получил 10 НеБаксов!</p>
    <button onclick="goLessons()">Вернуться к урокам</button>
  `;
}

function goHome() {
  document.getElementById("home").hidden = false;
  document.getElementById("lessons").hidden = true;
  document.getElementById("lessonPage").hidden = true;
  document.getElementById("extraPage").hidden = true;
}

function goLessons() {
  document.getElementById("home").hidden = true;
  document.getElementById("lessons").hidden = false;
  document.getElementById("lessonPage").hidden = true;
}

function showExtra(name) {
  document.getElementById("home").hidden = true;
  document.getElementById("lessons").hidden = true;
  document.getElementById("lessonPage").hidden = true;
  document.getElementById("extraPage").hidden = false;

  document.getElementById("extraTitle").textContent = name;
  document.getElementById("extraContent").innerHTML =
    `<p>Раздел «${name}» скоро откроется!</p>`;
}

function changeGrade() {
  selectedGrade = document.getElementById("gradeSelect").value;
  localStorage.setItem("selectedGrade", selectedGrade);

  buildSubjects();
  renderSubjects();
  goHome();
}

function startChaos() {
  alert("Ты нажал на кнопку НЕУЧИ.РУ. Удачи! 💀");
}

// Таймер — только шуточный, без взрыва.
let seconds = 600;

function updateTimer() {
  const timer = document.getElementById("timer");
  if (!timer) return;

  const minutes = Math.floor(seconds / 60);
  const remaining = seconds % 60;

  timer.textContent =
    String(minutes).padStart(2, "0") + ":" +
    String(remaining).padStart(2, "0");

  if (seconds > 0) {
    seconds--;
  } else {
    timer.textContent = "ШУТКА! 😂";
  }
}

document.getElementById("gradeSelect").value = selectedGrade;

document.getElementById("gradeSelect").addEventListener(
  "change",
  changeGrade
);

buildSubjects();
renderSubjects();
updateCoins();
updateTimer();
setInterval(updateTimer, 1000);
