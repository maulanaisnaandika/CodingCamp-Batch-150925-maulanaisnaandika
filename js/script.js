document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("todo-form");
  const todoInput = document.getElementById("todo-input");
  const dateInput = document.getElementById("date-input");
  const todoList = document.getElementById("todo-list");
  const filterInput = document.getElementById("filter-input");

  // Add Task
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const task = todoInput.value.trim();
    const date = dateInput.value;

    if (task === "" || date === "") {
      alert("Please fill out both fields!");
      return;
    }

    const li = document.createElement("li");
    li.innerHTML = `
      <span>${task} - <small>${date}</small></span>
      <button class="delete-btn">Delete</button>
    `;

    todoList.appendChild(li);

    todoInput.value = "";
    dateInput.value = "";
  });

  // Delete Task
  todoList.addEventListener("click", (e) => {
    if (e.target.classList.contains("delete-btn")) {
      e.target.parentElement.remove();
    }
  });

  // Filter Tasks
  filterInput.addEventListener("keyup", () => {
    const filterValue = filterInput.value.toLowerCase();
    const items = todoList.getElementsByTagName("li");

    Array.from(items).forEach((item) => {
      const text = item.textContent.toLowerCase();
      item.style.display = text.includes(filterValue) ? "flex" : "none";
    });
  });
});
