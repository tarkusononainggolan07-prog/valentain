function handleNoClick() {
  const noButton = document.querySelector(".no-button");
  const yesButton = document.querySelector(".yes-button");

  noButton.textContent = messages[messageIndex];
  messageIndex = (messageIndex + 1) % messages.length;

  const currentSize = parseFloat(
    window.getComputedStyle(yesButton).fontSize
  );

 yesButton.style.fontSize = `${currentSize * 1.5}px`;

}

function handleYesClick() {
  window.location.href = "yes_page.html";
}
const messages = [
  "Are you sure?",
  "Think again!",
  "Pleaseeee 🥺",
  "Don't break my heart 💔",
  "Just think about it!"
];

let messageIndex = 0;