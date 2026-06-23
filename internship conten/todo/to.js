const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
let editingTask = null;
addBtn.addEventListener("click", addOrUpdateTask);
function addOrUpdateTask() {
    const taskText = taskInput.value.trim();
    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }
    if (editingTask) {
        editingTask.textContent = taskText;
        addBtn.textContent = "Add";
        addBtn.style.background = "green";
        taskInput.value = "";
        editingTask = null;
        return;
    }
    const li = document.createElement("li");
    li.classList.add("task-item");
    const span = document.createElement("span");
    span.textContent = taskText;

const statusSelect = document.createElement("select");
statusSelect.classList.add("status-dropdown");


const defaultOption = document.createElement("option");
defaultOption.textContent = "Status";
defaultOption.value = "";
defaultOption.disabled = true;
defaultOption.selected = true;
statusSelect.appendChild(defaultOption);

const options = [
    "Not Completed",
    "Processing",
    "Completed"
];

options.forEach(status => {
    const option = document.createElement("option");
    option.value = status;
    option.textContent = status;
    statusSelect.appendChild(option);
});

statusSelect.addEventListener("change", () => {

    if (statusSelect.value === "Completed") {
        statusSelect.style.background = "green";
        statusSelect.style.color = "white";
    }

    else if (statusSelect.value === "Processing") {
        statusSelect.style.background = "orange";
        statusSelect.style.color = "white";
    }

    else if (statusSelect.value === "Not Completed") {
        statusSelect.style.background = "red";
        statusSelect.style.color = "white";
    }
});

statusSelect.style.background = "gray";
statusSelect.style.color = "white";
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.classList.add("edit-btn");
    editBtn.addEventListener("click", () => {
        taskInput.value = span.textContent;
        addBtn.textContent = "Update";
        addBtn.style.background = "blue";
        editingTask = span;
    });
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete-btn");
    deleteBtn.addEventListener("click", () => {
        li.remove();
        if (editingTask === span) {
            editingTask = null;
            taskInput.value = "";
            addBtn.textContent = "Add";
            addBtn.style.background = "green";
        }
    });
    li.appendChild(span);
    li.appendChild(statusSelect);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
    taskInput.value = "";
}