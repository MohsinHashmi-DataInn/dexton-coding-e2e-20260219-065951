const greetingEl = document.getElementById("greeting");
const toggleBtn = document.getElementById("toggle-btn");

const greetings = ["Hello World", "Hello Dexton"];
let index = 0;

toggleBtn.addEventListener("click", () => {
  index = index === 0 ? 1 : 0;
  greetingEl.textContent = greetings[index];
});
