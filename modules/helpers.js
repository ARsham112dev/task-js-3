export function deleteTask(tasks, deleteBtn) {
    const taskContainer = deleteBtn.closest(".task-container");
    taskContainer.classList.add("dis-none");
    const index = tasks.findIndex((item) => item.id === taskContainer.id);
    tasks.splice(index, 1);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
export function renderRandomId(tasks) {
    const fullText = "abcdefghijklmnopqrstuvwxyz";
    let randomId = "";
    randomId = randomLetter(randomId, fullText);
    while (tasks.some((task) => task.id === randomId)) {
        randomId = "";
        randomId = randomLetter(randomId, fullText);
    }
    return randomId;
}
export function renderTask(task, tasksContainer) {
    const createTaskContainer = document.createElement("div");
    const createTaskStatus = document.createElement("div");
    const createCheckBox = document.createElement("input");
    const createTaskName = document.createElement("input");
    const createLevelContainer = document.createElement("div");
    const createActionsContainer = document.createElement("div");
    const createEditContainer = document.createElement("button");
    const createDeleteButton = document.createElement("button");
    const createSaveEditBtn = document.createElement("button");
    const createCancelEditBtn = document.createElement("button");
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
export function addTask(tasks, addTaskInput, taskLevelSelect, tasksContainer, emptyState) {
    emptyState.classList.add("dis-none");
    const task = {
        name: addTaskInput.value,
        level: taskLevelSelect.value,
        id: renderRandomId(tasks),
        isActive: true,
    };
    tasks.push(task);
    renderTask(task, tasksContainer);
    addTaskInput.value = "";
    localStorage.setItem("tasks", JSON.stringify(tasks));
    console.log(task);
}
export function randomLetter(randomId, fullText) {
    for (let i = 0; i < 6; i++) {
        const randomIndex = Math.floor(Math.random() * fullText.length);
        const randomLetter = fullText[randomIndex];
        randomId += randomLetter;
    }
    return randomId;
}
export function checkLevel(task, taskLevel) {
    if (task.level === "High") {
        taskLevel.classList.add("high-style");
    }
    else if (task.level === "Medium") {
        taskLevel.classList.add("medium-style");
    }
    else if (task.level === "Low") {
        taskLevel.classList.add("low-style");
    }
}
export function editDisplayNone(button, deleteBtn, cancelBtn, saveBtn) {
    saveBtn.classList.remove("dis-none");
    deleteBtn.classList.add("dis-none");
    cancelBtn.classList.remove("dis-none");
    button.classList.add("dis-none");
}
export function resetAllTasks(tasksContainer) {
    const allTasks = tasksContainer.querySelectorAll(".task-container");
    allTasks.forEach((task) => {
        task.classList.remove("editing");
        const taskName = task.querySelector(".task-name");
        const editBtn = task.querySelector(".edit-btn");
        const deleteBtn = task.querySelector(".delete-btn");
        const saveBtn = task.querySelector(".save-edit-btn");
        const cancelBtn = task.querySelector(".cancel-edit-btn");
        taskName.disabled = true;
        taskName.readOnly = true;
        editBtn.classList.remove("dis-none");
        deleteBtn.classList.remove("dis-none");
        saveBtn.classList.add("dis-none");
        cancelBtn.classList.add("dis-none");
    });
}
export function editTask(event, tasksContainer) {
    const target = event.target;
    const editBtn = target.closest(".edit-btn");
    if (editBtn) {
        resetAllTasks(tasksContainer);
        const deleteBtn = editBtn.parentElement?.querySelector(".delete-btn");
        const cancelBtn = editBtn.parentElement?.querySelector(".cancel-edit-btn");
        const saveBtn = editBtn.parentElement?.querySelector(".save-edit-btn");
        editDisplayNone(editBtn, deleteBtn, cancelBtn, saveBtn);
        const taskContainer = editBtn.closest(".task-container");
        taskContainer.classList.add("editing");
        const taskName = taskContainer.querySelector(".task-name");
        taskName.removeAttribute("readonly");
        taskName.disabled = false;
        taskName.focus();
    }
}
export function saveEdit(target, tasks) {
    const taskContainer = target.closest(".task-container");
    const taskName = taskContainer.querySelector(".task-name");
    const editBtn = taskContainer.querySelector(".edit-btn");
    const deleteBtn = taskContainer.querySelector(".delete-btn");
    const cancelBtn = taskContainer.querySelector(".cancel-edit-btn");
    const task = tasks.find((item) => item.id === target.id);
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
export function updateTaskCount(allChipValue) {
    const tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
    allChipValue.textContent = String(tasks.length);
}
export function updateActiveCount(activeChipValue) {
    const tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
    const value = tasks.filter((task) => task.isActive).length;
    activeChipValue.textContent = String(value);
}
export function updateCompletedCount(completedChipValue) {
    const tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
    const value = tasks.filter((task) => !task.isActive).length;
    completedChipValue.textContent = String(value);
}
export function cancelEdit(cancelBtn) {
    const taskContainer = cancelBtn.closest(".task-container");
    const taskName = taskContainer.querySelector(".task-name");
    const saveBtn = taskContainer.querySelector(".save-edit-btn");
    const editBtn = taskContainer.querySelector(".edit-btn");
    const deleteBtn = taskContainer.querySelector(".delete-btn");
    saveBtn.classList.add("dis-none");
    editBtn.classList.remove("dis-none");
    deleteBtn.classList.remove("dis-none");
    cancelBtn.classList.add("dis-none");
    taskContainer.classList.remove("editing");
    taskName.disabled = true;
    taskName.setAttribute("readonly", "");
}
//# sourceMappingURL=helpers.js.map