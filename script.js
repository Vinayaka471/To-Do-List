// To-Do List - script.js


console.log("script.js loaded successfully");
let list = JSON.parse(localStorage.getItem("todo-list")) || [];

// Grab the elements we need from the HTML
const input = document.querySelector('input[type="text"]');
const addBtn = document.querySelector('div button');          // "Add Task" button
const clearBtn = document.querySelector('body > button:last-of-type'); // "Clear Completed"
const ul = document.querySelector('ul');

// ---------- Core helpers ----------

// Save the current list to localStorage so it survives a refresh
function save() {
  localStorage.setItem("todo-list", JSON.stringify(list));
}

// Re-render the whole list from scratch
function render() {
  ul.innerHTML = "";

  list.forEach((task, index) => {
    const li = document.createElement("li");

    // Checkbox to mark a task as done / not done
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.addEventListener("change", () => toggleDone(index));

    // The task text
    const span = document.createElement("span");
    span.textContent = task.text;
    span.style.flex = "1";
    if (task.done) {
      span.style.textDecoration = "line-through";
      span.style.opacity = "0.6";
    }

    // Delete button for a single task
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => deleteTask(index));

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);
    ul.appendChild(li);
  });
}

// ---------- Actions ----------

// Add a new task
function addTask() {
  const text = input.value.trim();
  if (text === "") return; // ignore empty input

  list.push({ text: text, done: false });
  input.value = "";
  save();
  render();
}

// Toggle a task's done state
function toggleDone(index) {
  list[index].done = !list[index].done;
  save();
  render();
}

// Delete a single task
function deleteTask(index) {
  list.splice(index, 1);
  save();
  render();
}

// Remove every completed task
function clearCompleted() {
  list = list.filter(task => !task.done);
  save();
  render();
}

// ---------- Event wiring ----------

addBtn.addEventListener("click", addTask);

// Pressing Enter inside the input also adds the task
input.addEventListener("keydown", function (e) {
  if (e.key === "Enter") addTask();
});

clearBtn.addEventListener("click", clearCompleted);

// First paint when the page loads
render();


console.log("script.js loaded successfully");

document.getElementById("output").textContent =
    "JavaScript working successfully!";