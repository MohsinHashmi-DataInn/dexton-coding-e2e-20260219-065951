const STORAGE_KEY = "taskBoardItems";

const state = {
  tasks: [],
  filter: "all",
};

const elements = {
  form: document.getElementById("task-form"),
  input: document.getElementById("task-input"),
  list: document.getElementById("task-list"),
  summary: document.getElementById("summary"),
  filters: document.getElementById("filters"),
};

function loadTasks() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return [];
  }

  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.tasks));
}

function addTask(title) {
  const cleanTitle = title.trim();
  if (!cleanTitle) {
    return;
  }

  state.tasks.push({
    id: crypto.randomUUID(),
    title: cleanTitle,
    completed: false,
  });

  saveTasks();
  render();
}

function toggleTaskComplete(taskId) {
  const task = state.tasks.find((item) => item.id === taskId);
  if (!task) {
    return;
  }

  task.completed = !task.completed;
  saveTasks();
  render();
}

function deleteTask(taskId) {
  state.tasks = state.tasks.filter((task) => task.id !== taskId);
  saveTasks();
  render();
}

function setFilter(filterName) {
  state.filter = filterName;

  Array.from(elements.filters.querySelectorAll("button")).forEach((button) => {
    const isActive = button.dataset.filter === filterName;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  render();
}

function getFilteredTasks() {
  if (state.filter === "active") {
    return state.tasks.filter((task) => !task.completed);
  }

  if (state.filter === "completed") {
    return state.tasks.filter((task) => task.completed);
  }

  return state.tasks;
}

function renderSummary() {
  const total = state.tasks.length;
  const completed = state.tasks.filter((task) => task.completed).length;
  const active = total - completed;

  elements.summary.textContent = `Total: ${total} | Active: ${active} | Completed: ${completed}`;
}

function createTaskListItem(task) {
  const item = document.createElement("li");
  item.className = "task-item";

  const main = document.createElement("div");
  main.className = "task-main";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = task.completed;
  checkbox.setAttribute("aria-label", `Toggle completion for ${task.title}`);
  checkbox.addEventListener("change", () => toggleTaskComplete(task.id));

  const title = document.createElement("span");
  title.className = "task-title";
  if (task.completed) {
    title.classList.add("is-completed");
  }
  title.textContent = task.title;

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "delete-btn";
  deleteButton.textContent = "Delete";
  deleteButton.addEventListener("click", () => deleteTask(task.id));

  main.appendChild(checkbox);
  main.appendChild(title);
  item.appendChild(main);
  item.appendChild(deleteButton);

  return item;
}

function renderTaskList() {
  const visibleTasks = getFilteredTasks();
  elements.list.innerHTML = "";

  if (visibleTasks.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty-state";
    empty.textContent = "No tasks to show for this filter.";
    elements.list.appendChild(empty);
    return;
  }

  visibleTasks.forEach((task) => {
    elements.list.appendChild(createTaskListItem(task));
  });
}

function render() {
  renderTaskList();
  renderSummary();
}

function attachEventHandlers() {
  elements.form.addEventListener("submit", (event) => {
    event.preventDefault();
    addTask(elements.input.value);
    elements.input.value = "";
    elements.input.focus();
  });

  elements.filters.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-filter]");
    if (!button) {
      return;
    }

    setFilter(button.dataset.filter);
  });
}

function initializeApp() {
  state.tasks = loadTasks();
  attachEventHandlers();
  render();
}

initializeApp();
