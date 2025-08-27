const emojis = [
  "💵",
  "💵",
  "😁",
  "😁",
  "😒",
  "😒",
  "😍",
  "😍",
  "😎",
  "😎",
  "✌️",
  "✌️",
  "🎶",
  "🎶",
  "🤣",
  "🤣",
];
let openCards = [];

let shufleEmojis = emojis.sort(() => (Math.random() > 0.5 ? 1 : -1));

for (let i = 0; i < emojis.length; i++) {
  let box = document.createElement("div");
  box.className = "item";
  box.innerHTML = shufleEmojis[i];
  box.onclick = handleCLick;
  document.querySelector(".game").appendChild(box);
}

function handleCLick() {
  if (openCards.length < 2) {
    this.classList.add("boxOpen");
    openCards.push(this);
  }

  if (openCards.length == 2) {
    setTimeout(checkMath, 500);
  }
}

console.log(openCards);

function checkMath() {
  if (openCards[0].innerHTML === openCards[1].innerHTML) {
    openCards[0].classList.add("boxMatch");
    openCards[1].classList.add("boxMatch");
  } else {
    openCards[0].classList.remove("boxOpen");
    openCards[1].classList.remove("boxOpen");
  }

  openCards = [];

  if (document.querySelectorAll(".boxMatch").length === emojis.length) {
    alert("Você Venceu!");
  }
}
