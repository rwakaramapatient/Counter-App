let count = 0;

const increase = document.getElementById("increase");
const decrease = document.getElementById("decrease");
const increase5 = document.getElementById("increase5");
const reset = document.getElementById("reset");
const counter = document.getElementById("counter");

if (!increase || !decrease || !increase5 || !reset || !counter) {
  throw new Error("Missing element IDs");
}

const updateDisplay = () => {
  counter.textContent = count;
};

increase.addEventListener("click", () => {
  count = count + 1;
  updateDisplay();
});

decrease.addEventListener("click", () => {
  count = count - 1;
  updateDisplay();
});

increase5.addEventListener("click", () => {
  count = count + 5;
  updateDisplay();
});

reset.addEventListener("click", () => {
  count = 0;
  updateDisplay();
});

updateDisplay();
