// IMPORT HELPERS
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
  handleEmptyState,
  filterTasks,
} from "../modules/helpers.js";
import type { ITask } from "../modules/helpers.js";
// VARIABLES
let activeCategory: string = "all";

// DOM
const noTasksFoundImg = document.querySelector(
  ".no-tasks-found",
) as HTMLImageElement;
noTasksFoundImg.classList.add("dis-none");
const form = document.querySelector("form") as HTMLFormElement;
const addTaskInput = document.getElementById(
  "add-task-name",
) as HTMLInputElement;
const taskLevelSelect = document.getElementById(
  "task-level-select",
) as HTMLSelectElement;
const allChip = document.getElementById("all-chip") as HTMLButtonElement;
allChip.classList.add("active")
const activeChip = document.getElementById("active-chip") as HTMLButtonElement;
const completedChip = document.getElementById(
  "completed-chip",
) as HTMLButtonElement;
const allChipValue = document.getElementById("all-count") as HTMLSpanElement;
updateTaskCount(allChipValue);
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

// HANDLE ADDING TASK
form.addEventListener("submit", (event) => {
  event.preventDefault();
  addTask(addTaskInput, taskLevelSelect, tasksContainer, emptyState);
  updateTaskCount(allChipValue);
  updateActiveCount(activeChipValue);
  updateCompletedCount(completedChipValue);
});
// HANDLE TASKS INFORMATION AND VISIBILITY AFTER EVERY REFRESH
window.addEventListener("pageshow", () => {
  const tasks: ITask[] = JSON.parse(localStorage.getItem("tasks") || "[]");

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
    filterTasks(activeCategory, emptyState, noTasksFoundImg);
    allChipValue.textContent = String(tasks.length);
  }
});
// HANDLE EDIT BTN ACTIONS
tasksContainer.addEventListener("click", (event) => {
  editTask(event, tasksContainer);
});
// HANDLE DELETE BTN ACTIONS
tasksContainer.addEventListener("click", (event) => {
  const target = event.target as HTMLElement;
  const deleteBtn = target.closest(".delete-btn") as HTMLButtonElement;

  if (deleteBtn) {
    deleteTask(deleteBtn);

    const tasks: ITask[] = JSON.parse(localStorage.getItem("tasks") || "[]");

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
// HANDLE SAVE-EDIT BTN ACTIONS
tasksContainer.addEventListener("click", (event) => {
  const target = event.target as HTMLElement;
  if (target.classList.contains("save-edit-btn")) {
    saveEdit(target);
  }
});
// HANDLE CHECKBOX-CHANGE'S ACTIONS
tasksContainer.addEventListener("change", (event: Event) => {
  const checkbox = event.target as HTMLInputElement;

  if (!checkbox.matches(".task-checkbox")) return;

  const tasks: ITask[] = JSON.parse(localStorage.getItem("tasks") || "[]");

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

  const matchCategory =
    activeCategory === "all" ||
    (activeCategory === "active" && task.isActive) ||
    (activeCategory === "completed" && !task.isActive);

  taskContainer.classList.toggle("dis-none", !matchCategory);
  handleEmptyState(activeCategory, tasks, emptyState, noTasksFoundImg);
});
// HANDLE CANCEL-EDIT BTN ACTIONS
tasksContainer.addEventListener("click", (event) => {
  const cancelBtn = event.target as HTMLButtonElement;
  if (!cancelBtn.matches(".cancel-edit-btn")) return;
  cancelEdit(cancelBtn);
});
// FILTER ACTIVE TASKS
activeChip.addEventListener("click", () => {
  activeCategory = "active";
  filterTasks(activeCategory, emptyState, noTasksFoundImg);
    const otherChips = document.querySelectorAll(".chip")
  otherChips.forEach((chip) => {
    chip.classList.remove("active")
  })
  activeChip.classList.add("active")
});
// FILTER ALL TASKS
allChip.addEventListener("click", () => {
  activeCategory = "all";
  filterTasks(activeCategory, emptyState, noTasksFoundImg);
  const otherChips = document.querySelectorAll(".chip")
  otherChips.forEach((chip) => {
    chip.classList.remove("active")
  })
  allChip.classList.add("active")

});
// FILTER COMPLETED TASKS
completedChip.addEventListener("click", () => {
  activeCategory = "completed";
  filterTasks(activeCategory, emptyState, noTasksFoundImg);
    const otherChips = document.querySelectorAll(".chip")
  otherChips.forEach((chip) => {
    chip.classList.remove("active")
  })
    completedChip.classList.add("active")

});
