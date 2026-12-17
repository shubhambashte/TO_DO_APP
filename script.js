let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "All";
let editId = null;

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
    const taskInput = document.getElementById("taskInput");
    const priority = document.getElementById("priority").value;
    const dueDate = document.getElementById("dueDate").value;

    const taskName = taskInput.value.trim();

    if (taskName === "") {
        alert("Please enter a task!");
        return;
    }

    if (editId !== null) {
        const task = tasks.find(t => t.id === editId);

        task.name = taskName;
        task.priority = priority;
        task.dueDate = dueDate;

        editId = null;
        document.getElementById("addBtn").textContent = "Add Task";

    } else {
        const task = {
            id: Date.now(),
            name: taskName,
            priority: priority,
            dueDate: dueDate,
            completed: false
        };

        tasks.push(task);
    }

    saveTasks();

    taskInput.value = "";
    document.getElementById("dueDate").value = "";

    displayTasks();
}

function displayTasks() {
    const taskList = document.getElementById("taskList");
    const search = document.getElementById("searchInput")
        .value.toLowerCase();

    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(task => {
        const matchesSearch = task.name.toLowerCase().includes(search);

        const matchesFilter =
            currentFilter === "All" ||
            (currentFilter === "Pending" && !task.completed) ||
            (currentFilter === "Completed" && task.completed);

        return matchesSearch && matchesFilter;
    });

    filteredTasks.forEach(task => {
        const li = document.createElement("li");
        li.className = "task-item";

        const info = document.createElement("div");
        info.className = "task-info";

        const name = document.createElement("strong");
        name.textContent = task.name;

        if (task.completed) {
            name.classList.add("completed");
        }

        const details = document.createElement("p");
        details.textContent =
            "Priority: " + task.priority +
            " | Due: " + (task.dueDate || "Not set");

        details.classList.add(task.priority.toLowerCase());

        info.append(name, details);

        const actions = document.createElement("div");

        const completeBtn = document.createElement("button");
        completeBtn.className = "complete-btn";
        completeBtn.textContent =
            task.completed ? "Undo" : "Complete";

        completeBtn.onclick = () => toggleTask(task.id);

        const editBtn = document.createElement("button");
        editBtn.className = "edit-btn";
        editBtn.textContent = "Edit";
        editBtn.onclick = () => editTask(task.id);

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-btn";
        deleteBtn.textContent = "Delete";
        deleteBtn.onclick = () => deleteTask(task.id);

        actions.append(completeBtn, editBtn, deleteBtn);
        li.append(info, actions);
        taskList.appendChild(li);
    });
}

function toggleTask(id) {
    const task = tasks.find(t => t.id === id);
    task.completed = !task.completed;

    saveTasks();
    displayTasks();
}

function editTask(id) {
    const task = tasks.find(t => t.id === id);

    document.getElementById("taskInput").value = task.name;
    document.getElementById("priority").value = task.priority;
    document.getElementById("dueDate").value = task.dueDate;

    editId = id;

    document.getElementById("addBtn").textContent = "Update Task";
}

function deleteTask(id) {
    if (confirm("Are you sure you want to delete this task?")) {
        tasks = tasks.filter(t => t.id !== id);

        if (editId === id) {
            editId = null;
            document.getElementById("addBtn").textContent = "Add Task";
        }

        saveTasks();
        displayTasks();
    }
}

function setFilter(filter) {
    currentFilter = filter;
    displayTasks();
}

displayTasks();