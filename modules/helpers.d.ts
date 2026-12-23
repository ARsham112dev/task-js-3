export interface ITask {
    name: string;
    level: string;
    id: string;
    isActive: boolean;
}
export declare function deleteTask(tasks: ITask[], deleteBtn: HTMLButtonElement): void;
export declare function renderRandomId(tasks: ITask[]): string;
export declare function renderTask(task: ITask, tasksContainer: HTMLDivElement): void;
export declare function addTask(tasks: ITask[], addTaskInput: HTMLInputElement, taskLevelSelect: HTMLSelectElement, tasksContainer: HTMLDivElement, emptyState: HTMLImageElement): void;
export declare function randomLetter(randomId: string, fullText: string): string;
export declare function checkLevel(task: ITask, taskLevel: HTMLDivElement): void;
export declare function editDisplayNone(button: any, deleteBtn: HTMLButtonElement, cancelBtn: HTMLButtonElement, saveBtn: HTMLButtonElement): void;
export declare function resetAllTasks(tasksContainer: HTMLDivElement): void;
export declare function editTask(event: any, tasksContainer: HTMLDivElement): void;
export declare function saveEdit(target: HTMLElement, tasks: ITask[]): void;
export declare function updateTaskCount(allChipValue: HTMLSpanElement): void;
export declare function updateActiveCount(activeChipValue: HTMLSpanElement): void;
export declare function updateCompletedCount(completedChipValue: HTMLSpanElement): void;
export declare function cancelEdit(cancelBtn: HTMLButtonElement): void;
//# sourceMappingURL=helpers.d.ts.map