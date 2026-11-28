(() => {
  const form = document.getElementById("todo-form");
  const input = document.getElementById("todo-input");
  const list = document.getElementById("todo-list");
  const emptyState = document.getElementById("empty-state");
  const counter = document.getElementById("todo-count");

  const STORAGE_KEY = "todos";

  function loadTodos() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY));
      return Array.isArray(raw) ? raw : [];
    } catch {
      return [];
    }
  }

  function saveTodos(todos) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }

  let todos = loadTodos();

  function render() {
    list.innerHTML = "";

    if (todos.length === 0) {
      emptyState.hidden = false;
      if (counter) counter.textContent = "0 tugas";
      return;
    }
    emptyState.hidden = true;

    todos.forEach((todo, index) => {
      const li = document.createElement("li");
      li.className = "todo-item" + (todo.completed ? " completed" : "");

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.className = "todo-check";
      checkbox.checked = todo.completed;
      checkbox.setAttribute("aria-label", 'Tandai "' + todo.text + '"');
      checkbox.addEventListener("change", () => {
        todos = TodoCore.toggle(todos, index);
        saveTodos(todos);
        render();
      });

      const text = document.createElement("span");
      text.className = "todo-text";
      text.textContent = todo.text;

      const delBtn = document.createElement("button");
      delBtn.className = "delete-btn";
      delBtn.type = "button";
      delBtn.textContent = "Hapus";
      delBtn.setAttribute("aria-label", 'Hapus "' + todo.text + '"');
      delBtn.addEventListener("click", () => {
        todos = TodoCore.remove(todos, index);
        saveTodos(todos);
        render();
      });

      li.appendChild(checkbox);
      li.appendChild(text);
      li.appendChild(delBtn);
      list.appendChild(li);
    });

    if (counter) {
      const c = TodoCore.count(todos);
      counter.textContent = c.total + " tugas · " + c.completed + " selesai";
    }
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const result = TodoCore.add(todos, input.value);
    if (!result.added) return;
    todos = result.todos;
    saveTodos(todos);
    input.value = "";
    render();
    input.focus();
  });

  render();
})();
