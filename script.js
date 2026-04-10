const messages = [
  "You have magnificent hair.",
  "You have the ass of the devil and the face of an angel.",
  "You are a very empathetic Jew.",
  "You cook a banging brisket.",
  "Your Kinder cookies could prompt world peace.",
  "You sing like a younger, more alive Amy Winehouse.",
  "You have the eyes of Bambi.",
  "You drive so well.",
  "You are the tallest in our immediate family, which is no small feat.",
  "Talia, I hate to admit it, but you have very good teeth.",
  "Your nose is pointy in just the right way.",
  "You make me laugh, with you, not at you.",
  "You write a formal email like nobody else can.",
  "You also throw a tantrum like no one else can <3",
  "You are hilarious in a way no one else can imitate.",
  "You make people feel looked after without making a big deal of it.",
  "You are ridiculously lovable exactly as you are.",
];

const letterButton = document.querySelector("#letter-button");
const messageElement = document.querySelector("#letter-message");
const promptElement = document.querySelector("#letter-prompt");
const nextButton = document.querySelector("#next-message");
const heartLayer = document.querySelector("#heart-layer");

let currentMessageIndex = 0;
let hasOpened = false;

function showMessage(index) {
  if (!messageElement || !promptElement) {
    return;
  }

  promptElement.classList.add("is-hidden");
  messageElement.classList.remove("is-hidden");
  messageElement.textContent = messages[index];
}

function spawnHearts(count = 10) {
  if (!heartLayer) {
    return;
  }

  for (let i = 0; i < count; i += 1) {
    const heart = document.createElement("span");
    const size = 14 + Math.random() * 26;
    const duration = 2200 + Math.random() * 1800;
    const left = Math.random() * 100;
    const drift = `${-80 + Math.random() * 160}px`;

    heart.className = "heart-burst";
    heart.style.left = `${left}%`;
    heart.style.width = `${size}px`;
    heart.style.height = `${size}px`;
    heart.style.animationDuration = `${duration}ms`;
    heart.style.setProperty("--drift", drift);

    heartLayer.appendChild(heart);
    window.setTimeout(() => {
      heart.remove();
    }, duration);
  }
}

function advanceMessage() {
  if (!hasOpened) {
    hasOpened = true;
    showMessage(currentMessageIndex);
    return;
  }

  currentMessageIndex = (currentMessageIndex + 1) % messages.length;
  showMessage(currentMessageIndex);
  spawnHearts();
}

if (letterButton && messageElement) {
  letterButton.addEventListener("click", () => {
    const opened = letterButton.classList.toggle("letter-open");
    letterButton.setAttribute("aria-expanded", String(opened));

    if (opened) {
      spawnHearts(14);
      advanceMessage();
    }
  });
}

if (nextButton) {
  nextButton.addEventListener("click", () => {
    if (letterButton && !letterButton.classList.contains("letter-open")) {
      letterButton.classList.add("letter-open");
      letterButton.setAttribute("aria-expanded", "true");
    }

    advanceMessage();
  });
}
