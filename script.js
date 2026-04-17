let todo = {
  title: "Onboarding of new employed Satff",
  description: "The HR onboard all newly employed staff. This is a long description to test collapse behavior.",
  priority: "High",
  status: "Pending",
  dueDate: new Date("2026-03-01T18:00:00"),
};

let expanded = false;

const titleEl = document.querySelector("[data-testid='test-todo-title']");
const descEl = document.querySelector("[data-testid='test-todo-description']");
const priorityEl = document.querySelector("[data-testid='test-todo-priority']");
const statusEl = document.querySelector("[data-testid='test-todo-status']");
const indicator = document.querySelector("[data-testid='test-todo-priority-indicator']");
const checkbox = document.getElementById("checkbox");
const statusControl = document.getElementById("status-control");
const timeEl = document.querySelector("[data-testid='test-todo-time-remaining']");
const overdueEl = document.querySelector("[data-testid='test-todo-overdue-indicator']");
const dueDateEl = document.getElementById("due-date");

const form = document.getElementById("edit-form");
const view = document.getElementById("view-mode");
const editBtn = document.getElementById("edit-btn");
const editWrapper = document.getElementById("edit-wrapper");
const cancelBtn = document.getElementById("cancel-btn");
/* RENDER */
function render() {
  titleEl.textContent = todo.title;
  descEl.textContent = todo.description;
  priorityEl.textContent = todo.priority;

  statusEl.textContent = todo.status;

  // STATUS COLOR FIX
  statusEl.className = "";
  if (todo.status === "Done") {
    statusEl.classList.add("status-done");
  } else if (todo.status === "In Progress") {
    statusEl.classList.add("status-progress");
  } else {
    statusEl.classList.add("status-pending");
  }

  statusControl.value = todo.status;

  indicator.className = `priority-indicator ${todo.priority.toLowerCase()}`;

  checkbox.checked = todo.status === "Done";

  document.querySelector(".todo-card")
    .classList.toggle("completed", todo.status === "Done");

  dueDateEl.textContent = `Due ${todo.dueDate.toDateString()}`;

  handleCollapse();
  updateTime();
}

/* TIME */
function updateTime() {
  if (todo.status === "Done") {
    timeEl.textContent = "Completed";
    return;
  }

  const diff = todo.dueDate - new Date();

  if (diff < 0) {
    overdueEl.classList.remove("hidden");
    timeEl.classList.add("overdue");

    const mins = Math.abs(Math.floor(diff / 60000));
    const hrs = Math.floor(mins / 60);

    timeEl.textContent =
      hrs > 0 ? `Overdue by ${hrs} hours` : `Overdue by ${mins} minutes`;

  } else {
    overdueEl.classList.add("hidden");
    timeEl.classList.remove("overdue");

    const mins = Math.floor(diff / 60000);
    const hrs = Math.floor(mins / 60);
    const days = Math.floor(hrs / 24);

    timeEl.textContent =
      days > 0 ? `Due in ${days} days` :
      hrs > 0 ? `Due in ${hrs} hours` :
      `Due in ${mins} minutes`;
  }
}

setInterval(updateTime, 60000);

/* COLLAPSE */
function handleCollapse() {
  const collapsible = document.getElementById("collapsible");

  if (!expanded && todo.description.length > 100) {
    collapsible.style.maxHeight = "60px";
    collapsible.style.overflow = "hidden";
  } else {
    collapsible.style.maxHeight = "none";
  }
}

document.getElementById("expand-btn").addEventListener("click", () => {
  expanded = !expanded;
  render();
});

/* STATUS + CHECKBOX */
checkbox.addEventListener("change", () => {
  todo.status = checkbox.checked ? "Done" : "Pending";
  render();
});

statusControl.addEventListener("change", () => {
  todo.status = statusControl.value;
  render();
});


/* OPEN EDIT */
editBtn.addEventListener("click", () => {
  editWrapper.classList.remove("hidden");

  // preload values
  document.getElementById("edit-title").value = todo.title;
  document.getElementById("edit-desc").value = todo.description;
  document.getElementById("edit-priority").value = todo.priority;
  document.getElementById("edit-date").value =
    todo.dueDate.toISOString().slice(0, 16);
});

/* CLOSE FUNCTION (REUSABLE) */
function closeEdit() {
  editWrapper.classList.add("hidden");
}

/* CANCEL */
cancelBtn.addEventListener("click", closeEdit);


/* SAVE */
form.addEventListener("submit", (e) => {
  e.preventDefault();

  todo.title = document.getElementById("edit-title").value;
  todo.description = document.getElementById("edit-desc").value;
  todo.priority = document.getElementById("edit-priority").value;
  todo.dueDate = new Date(document.getElementById("edit-date").value);

  closeEdit();
  render();
});

/* DELETE */
document.getElementById("delete-btn").addEventListener("click", () => {
  alert("Delete clicked");
});

/* INIT */
render();