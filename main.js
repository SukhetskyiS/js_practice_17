const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");
const filterSelect = document.getElementById("filter");
const sortSelect = document.getElementById("sort");

let todos = JSON.parse(localStorage.getItem("todos")) || [];

function renderTodos() {
  list.innerHTML = "";

  let filtered = [...todos];

  // Фильтрация
  const filter = filterSelect.value;
  if (filter === "active") {
    filtered = filtered.filter((todo) => !todo.completed);
  } else if (filter === "completed") {
    filtered = filtered.filter((todo) => todo.completed);
  }

  // Сортировка
  const sort = sortSelect.value;
  if (sort === "az") {
    filtered.sort((a, b) => a.text.localeCompare(b.text));
  } else if (sort === "za") {
    filtered.sort((a, b) => b.text.localeCompare(a.text));
  }

  filtered.forEach((todo, index) => {
    const li = document.createElement("li");
    li.className = todo.completed ? "completed" : "";

    const span = document.createElement("span");
    span.textContent = todo.text;
    span.ondblclick = () => editTodo(index, span);
    span.onclick = () => toggleTodo(index);

    const delBtn = document.createElement("button");
    delBtn.textContent = "❌";
    delBtn.onclick = (e) => {
      e.stopPropagation();
      deleteTodo(index);
    };

    li.append(span, delBtn);
    list.appendChild(li);
  });
}

function addTodo(text) {
  todos.push({ text, completed: false });
  saveAndRender();
}

function deleteTodo(index) {
  todos.splice(index, 1);
  saveAndRender();
}

function toggleTodo(index) {
  todos[index].completed = !todos[index].completed;
  saveAndRender();
}

function editTodo(index, spanElement) {
  const newText = prompt("Редактировать задачу:", todos[index].text);
  if (newText !== null && newText.trim() !== "") {
    todos[index].text = newText.trim();
    saveAndRender();
  }
}

function saveAndRender() {
  localStorage.setItem("todos", JSON.stringify(todos));
  renderTodos();
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (text !== "") {
    addTodo(text);
    input.value = "";
  }
});

filterSelect.addEventListener("change", renderTodos);
sortSelect.addEventListener("change", renderTodos);

renderTodos();
