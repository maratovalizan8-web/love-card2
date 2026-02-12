/* Переход на экран 2 */
function nextScreen() {
  document.getElementById("screen1").classList.remove("active");
  document.getElementById("screen2").classList.add("active");
}

/* Открытие письма */
function openLetter() {
  document.getElementById("screen2").classList.remove("active");
  document.getElementById("screen3").classList.add("active");
}

/* Кнопка "Не-а" убегает */
function runAway(button) {
  let x = Math.random() * 200 - 100;
  let y = Math.random() * 200 - 100;

  button.style.transform = `translate(${x}px, ${y}px)`;
}

/* Летающие сердечки */
const heartsContainer = document.querySelector(".hearts");

setInterval(() => {
  const heart = document.createElement("span");
  heart.innerHTML = "💗";

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 25 + 10 + "px";

  heartsContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 5000);
}, 300);

function caughtNope() {
  // показываем экран 4
  document.getElementById("screen2").classList.remove("active");
  document.getElementById("screen4").classList.add("active");
}

function tryAgain() {
  // возвращаем на экран 2 (выбор "Открыть / Не-а")
  document.getElementById("screen4").classList.remove("active");
  document.getElementById("screen2").classList.add("active");
}
function runAway(button) {
  let x = Math.random() * 300 - 150;
  let y = Math.random() * 250 - 120;

  button.style.position = "relative";
  button.style.transform = `translate(${x}px, ${y}px)`;
}
function runAway(button) {
  // делаем абсолютную, но контролируем границы
  button.style.position = "absolute";

  const padding = 10;

  const maxX = window.innerWidth - button.offsetWidth - padding;
  const maxY = window.innerHeight - button.offsetHeight - padding;

  const x = Math.max(padding, Math.random() * maxX);
  const y = Math.max(padding, Math.random() * maxY);

  button.style.left = x + "px";
  button.style.top = y + "px";
}