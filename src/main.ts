import {
  addTask,
  renderTask,
  editTask,
  deleteTask,
  saveEdit,
  updateTaskCount,
  updateActiveCount,
  updateCompletedCount,
  cancelEdit,
} from "../modules/helpers.js";
import type { ITask } from "../modules/helpers.js";
let tasks: ITask[] = [];
let activeCategory = "All";

// DOM
const form = document.querySelector("form") as HTMLFormElement;
const addTaskInput = document.getElementById(
  "add-task-name",
) as HTMLInputElement;
const taskLevelSelect = document.getElementById(
  "task-level-select",
) as HTMLSelectElement;
const addTaskBtn = document.getElementById("add-task-btn") as HTMLButtonElement;
const allChip = document.getElementById("all-chip") as HTMLButtonElement;
const activeChip = document.getElementById(
  "completed-chip",
) as HTMLButtonElement;
const allChipValue = document.getElementById("all-count") as HTMLSpanElement;
allChipValue.textContent = String(tasks.length);
const activeChipValue = document.getElementById(
  "active-count",
) as HTMLSpanElement;
updateActiveCount(activeChipValue);
const completedChipValue = document.getElementById(
  "completed-count",
) as HTMLSpanElement;
updateCompletedCount(completedChipValue);

const tasksContainer = document.getElementById(
  "tasks-container",
) as HTMLDivElement;
const emptyState = document.querySelector(".no-task-img") as HTMLImageElement;

form.addEventListener("submit", (event) => {
  event.preventDefault();
  addTask(tasks, addTaskInput, taskLevelSelect, tasksContainer, emptyState);
  updateTaskCount(allChipValue);
  updateActiveCount(activeChipValue);
  updateCompletedCount(completedChipValue);
});
window.addEventListener("pageshow", () => {
  tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
  if (tasks.length > 0) {
    emptyState.classList.add("dis-none");
    tasks.forEach((task) => {
      renderTask(task, tasksContainer);
      if (task.isActive === false) {
        const checkBox = document.querySelector(
          `.task-checkbox[id="${task.id}"]`,
        ) as HTMLInputElement;
        const taskContainer = document.querySelector(
          `.task-container[id="${task.id}"]`,
        ) as HTMLDivElement;
        const taskName = taskContainer.querySelector(
          ".task-name",
        ) as HTMLInputElement;
        checkBox.checked = true;
        taskName.classList.toggle("completed", checkBox.checked);
      }
    });
    allChipValue.textContent = String(tasks.length);
  }
});
tasksContainer.addEventListener("click", (event) => {
  editTask(event, tasksContainer);
});
tasksContainer.addEventListener("click", (event) => {
  const target = event.target as HTMLElement;
  const deleteBtn = target.closest(".delete-btn") as HTMLButtonElement;
  if (deleteBtn) {
    deleteTask(tasks, deleteBtn);
    updateTaskCount(allChipValue);
    updateActiveCount(activeChipValue);
    updateCompletedCount(completedChipValue);

    if (tasks.length === 0) {
      emptyState.classList.remove("dis-none");
      updateTaskCount(allChipValue);
      updateActiveCount(activeChipValue);
      updateCompletedCount(completedChipValue);
    }
  }
});
tasksContainer.addEventListener("click", (event) => {
  const target = event.target as HTMLElement;
  if (target.classList.contains("save-edit-btn")) {
    saveEdit(target, tasks);
  }
});
tasksContainer.addEventListener("change", (event: Event) => {
  const checkbox = event.target as HTMLInputElement;

  if (!checkbox.matches(".task-checkbox")) return;

  const taskContainer = checkbox.closest(".task-container") as HTMLDivElement;
  const taskName = taskContainer.querySelector(
    ".task-name",
  ) as HTMLInputElement;
  const task = tasks.find((item) => item.id === taskContainer.id);
  if (!task) return;
  task.isActive = !checkbox.checked;
  taskName.classList.toggle("completed", checkbox.checked);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  updateActiveCount(activeChipValue);
  updateCompletedCount(completedChipValue);
});
tasksContainer.addEventListener("click", (event) => {
  const cancelBtn = event.target as HTMLButtonElement;
  if (!cancelBtn.matches(".cancel-edit-btn")) return;
  cancelEdit(cancelBtn);
});
