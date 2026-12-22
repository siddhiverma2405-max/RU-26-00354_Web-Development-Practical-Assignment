const button = document.getElementById("moreBtn");
const more = document.getElementById("more");

button.addEventListener("click", () => {
  more.hidden = !more.hidden;
  button.textContent = more.hidden ? "Show details" : "Hide details";
});