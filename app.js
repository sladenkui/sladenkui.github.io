const form = document.getElementById("form");
const input = document.getElementById("input");
const list = document.getElementById("list");

let notes = JSON.parse(localStorage.getItem("notes") || "[]");
if (notes.length === 0) notes = ["Купить молоко", "Пройти урок про PWA"];

function render() {
  list.innerHTML = "";
  notes.forEach((note, index) => {
    const li = document.createElement("li");

    const text = document.createElement("span");
    text.textContent = note;

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.textContent = "×";
    deleteBtn.ariaLabel = "Удалить заметку";
    deleteBtn.addEventListener("click", () => {
      notes.splice(index, 1);
      render();
    });

    li.appendChild(text);
    li.appendChild(deleteBtn);
    list.appendChild(li);
  });
  localStorage.setItem("notes", JSON.stringify(notes));
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (input.value.trim() === "") return;
  notes.push(input.value.trim());
  input.value = "";
  render();
});

render();

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").then(() => {
    document.getElementById("status").textContent = "Service worker работает — приложение откроется и без интернета";
  });
}