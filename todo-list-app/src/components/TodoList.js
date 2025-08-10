class TodoList {
  constructor() {
    this.todos = [];
  }

  addTodo(todo) {
    const newTodo = {
      id: Date.now(),
      text: todo,
      completed: false,
    };
    this.todos.push(newTodo);
    this.saveToStorage();
    this.render();
  }

  removeTodo(id) {
    this.todos = this.todos.filter((todo) => todo.id !== id);
    this.saveToStorage();
    this.render();
  }

  toggleCompleted(id) {
    this.todos = this.todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    this.saveToStorage();
    this.render();
  }

  saveToStorage() {
    localStorage.setItem("todos", JSON.stringify(this.todos));
  }

  loadFromStorage() {
    const data = localStorage.getItem("todos");
    if (data) {
      this.todos = JSON.parse(data);
    }
  }

  render() {
    const todoListElement = document.getElementById("todo-list");
    todoListElement.innerHTML = "";

    this.todos.forEach((todo) => {
      const todoItem = document.createElement("div");
      todoItem.className = "todo-item";

      // Checkbox for completed
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = todo.completed;
      checkbox.onclick = () => this.toggleCompleted(todo.id);

      // Create span for text
      const textSpan = document.createElement("span");
      textSpan.style.textDecoration = todo.completed ? "line-through" : "none";
      textSpan.style.cursor = "pointer";
      textSpan.textContent = todo.text;

      // Double-click to edit
      textSpan.ondblclick = (e) => {
        e.stopPropagation();
        const input = document.createElement("input");
        input.type = "text";
        input.value = todo.text;
        input.className = "edit-input";
        todoItem.replaceChild(input, textSpan);
        input.focus();
        input.setSelectionRange(input.value.length, input.value.length);

        let finished = false;
        const finishEdit = (save) => {
          if (finished) return;
          finished = true;
          const newValue = input.value.trim();
          if (save && newValue && newValue !== todo.text) {
            this.editTodo(todo.id, newValue);
          } else {
            this.render();
          }
        };
        input.onblur = () => finishEdit(true);
        input.onkeydown = (e) => {
          if (e.key === "Enter") {
            finishEdit(true);
          } else if (e.key === "Escape") {
            finishEdit(false);
          }
        };
      };

      // Remove button
      const removeBtn = document.createElement("button");
      removeBtn.textContent = "Remove";
      removeBtn.onclick = () => this.removeTodo(todo.id);

      todoItem.appendChild(checkbox);
      todoItem.appendChild(textSpan);
      todoItem.appendChild(removeBtn);
      todoListElement.appendChild(todoItem);
    });
  }

  editTodo(id, newText) {
    this.todos = this.todos.map((todo) =>
      todo.id === id ? { ...todo, text: newText } : todo
    );
    this.saveToStorage();
    this.render();
  }
}

const todoList = new TodoList();
todoList.loadFromStorage();
export default todoList;
