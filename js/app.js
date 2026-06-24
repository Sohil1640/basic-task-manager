const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

const searchInput = document.getElementById("searchInput");
const priority = document.getElementById("priority");
const dueDate = document.getElementById("dueDate");
const clearCompleted = document.getElementById("clearCompleted");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

/* ---------- Event Listeners ---------- */

searchInput.addEventListener("input", renderTasks);

clearCompleted.addEventListener("click", function () {
    tasks = tasks.filter(task => !task.completed);

    saveTasks();
    renderTasks();
});

taskForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const text = taskInput.value.trim();

    if (text === "") {
        alert("Enter a task");
        return;
    }

    tasks.push({
        id: Date.now(),
        text: text,
        completed: false,
        editing: false,
        priority: priority.value,
        dueDate: dueDate.value
    });

    saveTasks();
    renderTasks();

    taskInput.value = "";
    priority.value = "Medium";
    dueDate.value = "";
});

document.addEventListener("keydown", function (e) {

    if (e.key === "Escape") {

        tasks.forEach(task => {
            task.editing = false;
        });

        renderTasks();
    }
});

document.getElementById("themeBtn").addEventListener("click", function () {
    document.body.classList.toggle("dark");
});

/* ---------- Local Storage ---------- */

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

/* ---------- CRUD ---------- */

function deleteTask(id) {

    tasks = tasks.filter(task => task.id !== id);

    saveTasks();
    renderTasks();
}

function editTask(id) {

    tasks = tasks.map(task => {

        if (task.id === id) {
            task.editing = true;
        }

        return task;
    });

    renderTasks();
}

function saveEdit(id) {

    const value =
        document
            .getElementById(`edit-${id}`)
            .value
            .trim();

    if (value === "") {
        alert("Task cannot be empty");
        return;
    }

    tasks = tasks.map(task => {

        if (task.id === id) {
            task.text = value;
            task.editing = false;
        }

        return task;
    });

    saveTasks();
    renderTasks();
}

function cancelEdit(id) {

    tasks = tasks.map(task => {

        if (task.id === id) {
            task.editing = false;
        }

        return task;
    });

    renderTasks();
}

function toggleTask(id) {

    tasks = tasks.map(task => {

        if (task.id === id) {
            task.completed = !task.completed;
        }

        return task;
    });

    saveTasks();
    renderTasks();
}

/* ---------- Filter ---------- */

function setFilter(filter) {

    currentFilter = filter;

    renderTasks();
}

/* ---------- Render ---------- */

function renderTasks() {

    taskList.innerHTML = "";

    let filteredTasks = [...tasks];

    const searchText =
        searchInput.value.toLowerCase();

    filteredTasks =
        filteredTasks.filter(task =>
            task.text
                .toLowerCase()
                .includes(searchText)
        );

    if (currentFilter === "active") {

        filteredTasks =
            filteredTasks.filter(
                task => !task.completed
            );
    }

    if (currentFilter === "completed") {

        filteredTasks =
            filteredTasks.filter(
                task => task.completed
            );
    }

    filteredTasks.forEach(task => {

        taskList.innerHTML += `

        <li class="task">

            <div class="task-left">

                <input
                    type="checkbox"
                    ${task.completed ? "checked" : ""}
                    onclick="toggleTask(${task.id})">

                ${
                    task.editing
                        ?
                        `
                        <input
                            type="text"
                            id="edit-${task.id}"
                            value="${task.text}">
                        `
                        :
                        `
                        <div>

                            <span class="${task.completed ? "completed" : ""}">
                                ${task.text}
                            </span>

                            <br>

                            <small>
                                Priority: ${task.priority}
                            </small>

                            <br>

                            <small>
                                Due: ${task.dueDate || "No Date"}
                            </small>

                        </div>
                        `
                }

            </div>

            <div class="task-right">

                ${
                    task.editing
                        ?
                        `
                        <button onclick="saveEdit(${task.id})">
                            Save
                        </button>

                        <button onclick="cancelEdit(${task.id})">
                            Cancel
                        </button>
                        `
                        :
                        `
                        <button onclick="editTask(${task.id})">
                            Edit
                        </button>
                        `
                }

                <button onclick="deleteTask(${task.id})">
                    Delete
                </button>

            </div>

        </li>
        `;
    });

    updateStats();
}

/* ---------- Statistics ---------- */

function updateStats() {

    const total = tasks.length;

    const completed =
        tasks.filter(task => task.completed).length;

    const active =
        total - completed;

    document.getElementById("totalTasks").textContent = total;
    document.getElementById("completedTasks").textContent = completed;
    document.getElementById("activeTasks").textContent = active;
}

/* ---------- Initial Render ---------- */

renderTasks();