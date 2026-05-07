// ============================
// DOM Elements
// ============================

const form = document.getElementById("task-form");

const input = document.getElementById("task-input");

const list = document.getElementById("task-list");

const filterButtons = document.querySelectorAll(
  ".filters button"
);

// ============================
// State
// ============================

let tasks = JSON.parse(
  localStorage.getItem("tasks")
) || [];

let currentFilter = "all";

// ============================
// Create Task Object
// ============================

function createTask(text) {

  return {

    id: Date.now(),

    text: text.trim(),

    completed: false

  };

}

// ============================
// Validation
// ============================

function validateTask(text) {

  if (!text.trim()) {

    alert("Task cannot be empty!");

    return false;
  }

  if (text.length > 100) {

    alert("Task is too long!");

    return false;
  }

  return true;
}

// ============================
// Save Tasks
// ============================

function saveTasks() {

  localStorage.setItem(
    "tasks",
    JSON.stringify(tasks)
  );

}

// ============================
// Filter Tasks
// ============================

function getFilteredTasks() {

  if (currentFilter === "active") {

    return tasks.filter(
      task => !task.completed
    );

  }

  if (currentFilter === "completed") {

    return tasks.filter(
      task => task.completed
    );

  }

  return tasks;
}

// ============================
// Render Tasks
// ============================

function renderTasks() {

  list.innerHTML = "";

  const filteredTasks = getFilteredTasks();

  if (filteredTasks.length === 0) {

    list.innerHTML = `
      <div class="empty-state">
        <h2>📭 No Tasks Found</h2>
        <p>Add some tasks to get started!</p>
      </div>
    `;

    return;
  }

  filteredTasks.forEach(task => {

    const li = document.createElement("li");

    li.className = task.completed
      ? "task completed"
      : "task";

    li.dataset.id = task.id;

    li.innerHTML = `

      <div class="task-left">

        <input
          type="checkbox"
          ${task.completed ? "checked" : ""}
        />

        <span>${task.text}</span>

      </div>

      <button class="delete-btn">
        ✖
      </button>

    `;

    list.appendChild(li);

  });

}

// ============================
// Update Counter
// ============================

function updateCounter() {

  const remaining = tasks.filter(
    task => !task.completed
  ).length;

  document.getElementById(
    "task-count"
  ).innerText = `${remaining} Tasks Remaining`;

}

// ============================
// Refresh UI
// ============================

function refreshUI() {

  renderTasks();

  updateCounter();

  saveTasks();

}

// ============================
// Initial Render
// ============================

refreshUI();

// ============================
// Add Task
// ============================

form.addEventListener("submit", e => {

  e.preventDefault();

  const text = input.value;

  if (!validateTask(text)) return;

  tasks.push(createTask(text));

  input.value = "";

  refreshUI();

});

// ============================
// Delete + Toggle
// ============================

list.addEventListener("click", e => {

  const taskElement = e.target.closest(".task");

  if (!taskElement) return;

  const id = Number(taskElement.dataset.id);

  const task = tasks.find(
    t => t.id === id
  );

  // Delete Task
  if (e.target.classList.contains("delete-btn")) {

    const confirmDelete = confirm(
      "Delete this task?"
    );

    if (confirmDelete) {

      tasks = tasks.filter(
        task => task.id !== id
      );

    }

  }

  // Toggle Complete
  if (e.target.type === "checkbox") {

    task.completed = e.target.checked;

  }

  refreshUI();

});

// ============================
// Filters
// ============================

filterButtons.forEach(button => {

  button.addEventListener("click", () => {

    currentFilter = button.dataset.filter;

    filterButtons.forEach(btn => {

      btn.classList.remove(
        "active-filter"
      );

    });

    button.classList.add(
      "active-filter"
    );

    refreshUI();

  });

});