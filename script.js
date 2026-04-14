const dueDate = new Date("2026-03-01T18:00:00Z");
const timeEl = document.getElementById("time-remaining");
const checkbox = document.getElementById("complete-toggle");
const statusEl = document.getElementById("todo-status");
const card = document.querySelector(".todo-card");
const title = document.querySelector("[data-testid='test-todo-title']");

function updateTime() {
  const now = new Date();
  const diff = dueDate - now;

  const minutes = Math.floor(diff / (1000 * 60));
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (diff <= 0) {
    if (Math.abs(minutes) < 1) {
      timeEl.textContent = "Due now!";
    } else if (Math.abs(hours) < 1) {
      timeEl.textContent = `Overdue by ${Math.abs(minutes)} minutes`;
    } else {
      timeEl.textContent = `Overdue by ${Math.abs(hours)} hours`;
    }
  } else {
    if (days > 0) {
      timeEl.textContent = `Due in ${days} days`;
    } else if (hours > 0) {
      timeEl.textContent = `Due in ${hours} hours`;
    } else if (minutes > 0) {
      timeEl.textContent = `Due in ${minutes} minutes`;
    } else {
      timeEl.textContent = "Due now!";
    }
  }
}

updateTime();
setInterval(updateTime, 60000);

/* CHECKBOX BEHAVIOR */
checkbox.addEventListener("change", () => {
  if (checkbox.checked) {
    statusEl.textContent = "Done";
    statusEl.classList.remove("pending");
    statusEl.classList.add("done");
    // card.classList.add("completed");
    document.getElementById("test-todo-title").style.color="red";
  } else {
    statusEl.textContent = "Pending";
    statusEl.classList.remove("done");
    statusEl.classList.add("pending");
    card.classList.remove("completed");
  }
});

/* BUTTONS */
document.querySelector("[data-testid='test-todo-edit-button']")
  .addEventListener("click", () => {
    console.log("edit clicked");
  });

document.querySelector("[data-testid='test-todo-delete-button']")
  .addEventListener("click", () => {
    alert("Delete clicked");
  });

  function changeHead(){
   document.getElementById("todo-title").style.color="Green";
    // return change
  
  }