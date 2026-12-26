const keys = ["7", "8", "9", "/", "4", "5", "6", "*",
  "1", "2", "3", "-", "C", "0", "=", "+"];
const keypad = document.querySelector("#keys");
for (const key of keys) {
  const button = document.createElement("button");
  button.textContent = key;
  button.addEventListener("click", () => press(key));
  keypad.append(button);
}

let sum = "";
function show(text) {
  document.querySelector("#screen").textContent = text;
}
function press(key) {
  if (key === "C") sum = "";
  else if (key === "=") sum = work(sum);
  else sum = sum + key;
  show(sum || "0");
}

function work(text) {
  const parts = text.split(/([-+*\/])/);
  let answer = Number(parts[0]);
  for (let i = 1; i < parts.length; i += 2) {
    const next = Number(parts[i + 1]);
    if (parts[i] === "+") answer += next;
    if (parts[i] === "-") answer -= next;
    if (parts[i] === "*") answer *= next;
    if (parts[i] === "/") answer /= next;
  }
  return String(answer);
}