import todoList from "./components/TodoList.js";

document.getElementById("addTodoButton").addEventListener("click", () => {
  const input = document.getElementById("todoInput");
  const value = input.value.trim();
  if (value) {
    todoList.addTodo(value);
    input.value = "";
  }
});

// Allow pressing Enter to add a todo
document.getElementById("todoInput").addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    document.getElementById("addTodoButton").click();
  }
});

// Initial render
todoList.render();

// Expose todoList globally for remove button onclick
window.todoList = todoList;
