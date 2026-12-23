export interface ITask {
  name: string;
  level: string;
  id: string;
  isActive: boolean;
}
// DELTE TASK FUNCTION
export function deleteTask(deleteBtn: HTMLButtonElement) {
  const tasks: ITask[] = JSON.parse(localStorage.getItem("tasks") || "[]");

  const taskContainer = deleteBtn.closest(".task-container") as HTMLElement;
  taskContainer.classList.add("dis-none");
  const index = tasks.findIndex((item) => item.id === taskContainer.id);
  tasks.splice(index, 1);
  taskContainer.remove()
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
// RENDER RANDOM ID ALGORITHM
export function renderRandomId(): string {
  const tasks: ITask[] = JSON.parse(localStorage.getItem("tasks") || "[]");

  const fullText: string = "abcdefghijklmnopqrstuvwxyz";
  let randomId: string = "";
  randomId = randomLetter(randomId, fullText);
  while (tasks.some((task) => task.id === randomId)) {
    randomId = "";
    randomId = randomLetter(randomId, fullText);
  }
  return randomId;
}
// RENDER TASK CONTAINER
export function renderTask(task: ITask, tasksContainer: HTMLDivElement): void {
  const createTaskContainer = document.createElement("div") as HTMLDivElement;
  const createTaskStatus = document.createElement("div") as HTMLDivElement;
  const createCheckBox = document.createElement("input") as HTMLInputElement;
  const createTaskName = document.createElement("input") as HTMLInputElement;
  const createLevelContainer = document.createElement("div") as HTMLDivElement;
  const createActionsContainer = document.createElement(
    "div",
  ) as HTMLDivElement;
  const createEditContainer = document.createElement(
    "button",
  ) as HTMLButtonElement;
  const createDeleteButton = document.createElement(
    "button",
  ) as HTMLButtonElement;
  const createSaveEditBtn = document.createElement(
    "button",
  ) as HTMLButtonElement;
  const createCancelEditBtn = document.createElement(
    "button",
  ) as HTMLButtonElement;

  const taskContainer = tasksContainer.appendChild(createTaskContainer);
  taskContainer.className = "task-container";
  taskContainer.id = task.id;
  const taskStatus = taskContainer.appendChild(createTaskStatus);
  taskStatus.className = "task-status";
  const checkBox = taskStatus.appendChild(createCheckBox);
  checkBox.type = "checkbox";
  checkBox.className = "task-checkbox";
  checkBox.id = task.id;
  const taskName = taskStatus.appendChild(createTaskName);
  taskName.type = "text";
  taskName.value = task.name;
  taskName.readOnly = true;
  taskName.className = "task-name";
  taskName.disabled = true;
  taskName.setAttribute("readonly", "");
  const taskLevel = taskContainer.appendChild(createLevelContainer);
  taskLevel.textContent = task.level;
  checkLevel(task, taskLevel);
  const actionsContainer = taskContainer.appendChild(createActionsContainer);
  actionsContainer.className = "task-actions";
  const editContainer = actionsContainer.appendChild(createEditContainer);
  editContainer.className = "edit-btn";
  editContainer.innerHTML = '<img src="assets/icons/edit-icon.png" icon">';
  const deleteButton = actionsContainer.appendChild(createDeleteButton);
  deleteButton.className = "delete-btn";
  deleteButton.innerHTML =
    '<img src="assets/icons/delete-icon.png" alt="edit icon">';
  const saveEditBtn = actionsContainer.appendChild(createSaveEditBtn);
  saveEditBtn.className = "save-edit-btn";
  saveEditBtn.id = task.id;
  saveEditBtn.classList.add("dis-none");
  saveEditBtn.textContent = "Save";
  const cancelEditBtn = actionsContainer.appendChild(createCancelEditBtn);
  cancelEditBtn.className = "cancel-edit-btn";
  cancelEditBtn.classList.add("dis-none");
  cancelEditBtn.textContent = "Cancel";
}
// ADD TASK TO TASKS ARRAY AND INFORM IT
export function addTask(
  addTaskInput: HTMLInputElement,
  taskLevelSelect: HTMLSelectElement,
  tasksContainer: HTMLDivElement,
  emptyState: HTMLImageElement,
): void {
  const tasks: ITask[] = JSON.parse(localStorage.getItem("tasks") || "[]");

  emptyState.classList.add("dis-none");
  const task: ITask = {
    name: addTaskInput.value,
    level: taskLevelSelect.value,
    id: renderRandomId(),
    isActive: true,
  };

  tasks.push(task);
  renderTask(task, tasksContainer);
  addTaskInput.value = "";
  localStorage.setItem("tasks", JSON.stringify(tasks));
  console.log(task);
}
// RENDER RANDOM LETTERS TO RENDER RANDOM ID
export function randomLetter(randomId: string, fullText: string): string {
  for (let i = 0; i < 6; i++) {
    const randomIndex = Math.floor(Math.random() * fullText.length);
    const randomLetter = fullText[randomIndex];
    randomId += randomLetter;
  }

  return randomId;
}
// CHECK TASK LEVEL
export function checkLevel(task: ITask, taskLevel: HTMLDivElement): void {
  if (task.level === "High") {
    taskLevel.classList.add("high-style");
  } else if (task.level === "Medium") {
    taskLevel.classList.add("medium-style");
  } else if (task.level === "Low") {
    taskLevel.classList.add("low-style");
  }
}
// REMOVE EDIT & DELETE BTNS AFTER TAPPING EDIT BTN
export function editDisplayNone(
  button: any,
  deleteBtn: HTMLButtonElement,
  cancelBtn: HTMLButtonElement,
  saveBtn: HTMLButtonElement,
): void {
  saveBtn.classList.remove("dis-none");
  deleteBtn.classList.add("dis-none");
  cancelBtn.classList.remove("dis-none");
  button.classList.add("dis-none");
}
// RESET ALL OTHER TASKS EDITING STYLIES
export function resetAllTasks(tasksContainer: HTMLDivElement): void {
  const allTasks = tasksContainer.querySelectorAll(".task-container");

  allTasks.forEach((task) => {
    task.classList.remove("editing");

    const taskName = task.querySelector(".task-name") as HTMLInputElement;
    const editBtn = task.querySelector(".edit-btn") as HTMLButtonElement;
    const deleteBtn = task.querySelector(".delete-btn") as HTMLButtonElement;
    const saveBtn = task.querySelector(".save-edit-btn") as HTMLButtonElement;
    const cancelBtn = task.querySelector(
      ".cancel-edit-btn",
    ) as HTMLButtonElement;

    taskName.disabled = true;
    taskName.readOnly = true;

    editBtn.classList.remove("dis-none");
    deleteBtn.classList.remove("dis-none");
    saveBtn.classList.add("dis-none");
    cancelBtn.classList.add("dis-none");
  });
}
// EDIT TASKS 
export function editTask(event: any, tasksContainer: HTMLDivElement) {
  const target = event.target as HTMLElement;
  const editBtn = target.closest(".edit-btn") as HTMLButtonElement;
  if (editBtn) {
    resetAllTasks(tasksContainer);
    const deleteBtn = editBtn.parentElement?.querySelector(
      ".delete-btn",
    ) as HTMLButtonElement;
    const cancelBtn = editBtn.parentElement?.querySelector(
      ".cancel-edit-btn",
    ) as HTMLButtonElement;
    const saveBtn = editBtn.parentElement?.querySelector(
      ".save-edit-btn",
    ) as HTMLButtonElement;
    editDisplayNone(editBtn, deleteBtn, cancelBtn, saveBtn);

    const taskContainer = editBtn.closest(".task-container") as HTMLDivElement;
    taskContainer.classList.add("editing");
    const taskName = taskContainer.querySelector(
      ".task-name",
    ) as HTMLInputElement;
    taskName.removeAttribute("readonly");
    taskName.disabled = false;
    taskName.focus();
  }
}
// SAVE TASK EDITS
export function saveEdit(target: HTMLElement): void {
  const tasks: ITask[] = JSON.parse(localStorage.getItem("tasks") || "[]");

  const taskContainer = target.closest(".task-container") as HTMLDivElement;

  const taskName = taskContainer.querySelector(
    ".task-name",
  ) as HTMLInputElement;
  const editBtn = taskContainer.querySelector(".edit-btn") as HTMLButtonElement;
  const deleteBtn = taskContainer.querySelector(
    ".delete-btn",
  ) as HTMLButtonElement;
  const cancelBtn = taskContainer.querySelector(
    ".cancel-edit-btn",
  ) as HTMLButtonElement;
  const task: ITask = tasks.find((item) => item.id === target.id)!;
  task.name = taskName.value;
  target.classList.add("dis-none");
  editBtn.classList.remove("dis-none");
  deleteBtn.classList.remove("dis-none");
  cancelBtn.classList.add("dis-none");
  taskName.disabled = true;
  taskName.setAttribute("readonly", "");
  taskContainer.classList.remove("editing");
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
// UPDATE ALL TASKS COUNT IN DOM
export function updateTaskCount(allChipValue: HTMLSpanElement): void {
  const tasks: ITask[] = JSON.parse(localStorage.getItem("tasks") || "[]");
  allChipValue.textContent = String(tasks.length);
}
// UPDATE ALL ACTIVE TASKS COUNT IN DOM
export function updateActiveCount(activeChipValue: HTMLSpanElement): void {
  const tasks: ITask[] = JSON.parse(localStorage.getItem("tasks") || "[]");
  const value = tasks.filter((task) => task.isActive).length;
  activeChipValue.textContent = String(value);
}
// UPDATE ALL COMPLETED TASKS IN DOM
export function updateCompletedCount(
  completedChipValue: HTMLSpanElement,
): void {
  const tasks: ITask[] = JSON.parse(localStorage.getItem("tasks") || "[]");
  const value = tasks.filter((task) => !task.isActive).length;
  completedChipValue.textContent = String(value);
}
// CANCEL TASK EDITING
export function cancelEdit(cancelBtn: HTMLButtonElement): void {
  const taskContainer = cancelBtn.closest(".task-container") as HTMLDivElement;
  const taskName = taskContainer.querySelector(
    ".task-name",
  ) as HTMLInputElement;

  const saveBtn = taskContainer.querySelector(
    ".save-edit-btn",
  ) as HTMLButtonElement;
  const editBtn = taskContainer.querySelector(".edit-btn") as HTMLButtonElement;
  const deleteBtn = taskContainer.querySelector(
    ".delete-btn",
  ) as HTMLButtonElement;

  saveBtn.classList.add("dis-none");
  editBtn.classList.remove("dis-none");
  deleteBtn.classList.remove("dis-none");
  cancelBtn.classList.add("dis-none");
  taskContainer.classList.remove("editing");
  taskName.disabled = true;
  taskName.setAttribute("readonly", "");
}
// HANDLE CHECK BOX ACTIONS
export function handleTaskCheckbox(
  event: Event,
  activeCategory: string,
  activeChipValue: HTMLElement,
  completedChipValue: HTMLElement,
): void {
  const tasks: ITask[] = JSON.parse(localStorage.getItem("tasks") || "[]");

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

  const matchCategory =
    activeCategory === "all" ||
    (activeCategory === "active" && task.isActive) ||
    (activeCategory === "completed" && !task.isActive);

  taskContainer.classList.toggle("dis-none", !matchCategory);
}
// FILTER INVISIBLE TASKS
export function filterTasks(
  activeCategory: string,
  emptyState: HTMLElement,
  noTasksFoundImg: HTMLElement,
): void {
  console.count("filterTasks");
  const tasksContainers = document.querySelectorAll(".task-container");
  const tasks: ITask[] = JSON.parse(localStorage.getItem("tasks") || "[]");
  tasksContainers.forEach((taskContainer) => {
    const task: ITask | undefined = tasks.find(
      (item) => item.id === taskContainer.id,
    );
    const matchCategory =
      activeCategory === "all" ||
      (activeCategory === "active" && task?.isActive) ||
      (activeCategory === "completed" && !task?.isActive);
    taskContainer.classList.toggle("dis-none", !matchCategory);
  });
  handleEmptyState(activeCategory, tasks, emptyState, noTasksFoundImg);
}
// LOAD TASKS AFTER EVERY REFRESH
export function loadTasks(
  tasksContainer: HTMLDivElement,
  emptyState: HTMLElement,
  noTasksFoundImg: HTMLElement,
  activeCategory: string,
  allChipValue: HTMLElement,
): void {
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
}
// HANDLE EMPTY STATE VISIBILITY
export function handleEmptyState(
  activeCategory: string,
  tasks: ITask[],
  emptyState: HTMLElement,
  noTasksFoundImg: HTMLElement,
): void {
  const visibleTasks = document.querySelectorAll(
    ".task-container:not(.dis-none)",
  );

  if (activeCategory === "all" && tasks.length === 0) {
    emptyState.classList.remove("dis-none");
    noTasksFoundImg.classList.add("dis-none");
  } else if (visibleTasks.length === 0) {
    noTasksFoundImg.classList.remove("dis-none");
    emptyState.classList.add("dis-none");
  } else {
    emptyState.classList.add("dis-none");
    noTasksFoundImg.classList.add("dis-none");
  }
}
