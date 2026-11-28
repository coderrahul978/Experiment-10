let count = 0;
document.getElementById("btn").addEventListener("click", () => {
  count++;
  document.getElementById("output").textContent = `Button clicked ${count} time(s)!`;
});