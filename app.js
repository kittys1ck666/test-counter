let count = 0;
const button = document.getElementById("btn");
const button2 = document.getElementById("btn2");
const counter = document.getElementById("counter");

button.addEventListener("click", () => {
  count++;
  counter.textContent = count;
});

button2.addEventListener("click", () => {
  count--;
  counter.textContent = count;
});
