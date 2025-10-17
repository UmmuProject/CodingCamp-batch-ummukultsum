const addBtn = document.getElementById("addBtn");
const deleteAllBtn = document.getElementById("deleteAll");
const todoInput = document.getElementById("todoInput");
const dueDate = document.getElementById("dueDate");
const todoList = document.getElementById("todoList");
const searchInput = document.getElementById("searchInput");
const statusFilter = document.getElementById("statusFilter");
const applyFilter = document.getElementById("applyFilter");
const resetFilter = document.getElementById("resetFilter");

let todos = JSON.parse(localStorage.getItem("todos")) || [];

renderTodos(todos);

addBtn.addEventListener("click", () => {
  const task = todoInput.value.trim();
  const date = dueDate.value;

  if (!task) {
    alert("Please enter a task!");
    return;
  }

  const newTodo = { task, date, status: "Pending" };
  todos.push(newTodo);
  saveTodos();
  renderTodos(todos);

  todoInput.value = "";
  dueDate.value = "";
});

deleteAllBtn.addEventListener("click", () => {
  if (confirm("Are you sure you want to delete all tasks?")) {
    todos = [];
    saveTodos();
    renderTodos(todos);
  }
});

// Filter
applyFilter.addEventListener("click", () => {
  const searchValue = searchInput.value.toLowerCase();
  const statusValue = statusFilter.value;

  const filtered = todos.filter(todo => {
    const matchName = todo.task.toLowerCase().includes(searchValue);
    const matchStatus = statusValue === "All" || todo.status === statusValue;
    return matchName && matchStatus;
  });

  renderTodos(filtered);
});

resetFilter.addEventListener("click", () => {
  searchInput.value = "";
  statusFilter.value = "All";
  renderTodos(todos);
});

// Functions
function renderTodos(list) {
  todoList.innerHTML = "";

  if (list.length === 0) {
    todoList.innerHTML = `<tr><td colspan="4" class="no-task">No task found</td></tr>`;
    return;
  }

  list.forEach((todo, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${todo.task}</td>
      <td>${todo.date || "-"}</td>
      <td>${todo.status}</td>
      <td>
        <button class="action-btn" onclick="completeTask(${index})">✓</button>
        <button class="action-btn" onclick="deleteTask(${index})">🗑️</button>
      </td>
    `;
    todoList.appendChild(row);
  });
}

function completeTask(index) {
  todos[index].status = todos[index].status === "Pending" ? "Done" : "Pending";
  saveTodos();
  renderTodos(todos);
}

function deleteTask(index) {
  todos.splice(index, 1);
  saveTodos();
  renderTodos(todos);
}

function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}
