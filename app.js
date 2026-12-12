// StudyFlow AI - Task Manager

document.addEventListener("DOMContentLoaded", () => {

    const taskForm = document.getElementById("taskForm");
    const taskTitle = document.getElementById("taskTitle");
    const taskDate = document.getElementById("taskDate");
    const taskPriority = document.getElementById("taskPriority");

    const taskList = document.getElementById("taskList");
    const searchInput = document.getElementById("searchInput");
    const filterStatus = document.getElementById("filterStatus");

    const totalTasks = document.getElementById("totalTasks");
    const pendingTasks = document.getElementById("pendingTasks");
    const completedTasks = document.getElementById("completedTasks");

    // Load saved tasks
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    // Save tasks
    function saveTasks() {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }

    // Update Dashboard
    function updateDashboard() {

        totalTasks.textContent = tasks.length;

        pendingTasks.textContent =
            tasks.filter(task => task.status === "Pending").length;

        completedTasks.textContent =
            tasks.filter(task => task.status === "Completed").length;
    }

    // Display Tasks
    function displayTasks() {

        taskList.innerHTML = "";

        const searchText = searchInput.value.toLowerCase();
        const selectedStatus = filterStatus.value;

        const filteredTasks = tasks.filter(task => {

            const matchesSearch =
                task.title.toLowerCase().includes(searchText);

            const matchesStatus =
                selectedStatus === "All" ||
                task.status === selectedStatus;

            return matchesSearch && matchesStatus;
        });

        if (filteredTasks.length === 0) {
            taskList.textContent = "No tasks found.";
        }

        filteredTasks.forEach(task => {

            const taskCard = document.createElement("div");
            taskCard.className = "task-item";

            const taskDetails = document.createElement("div");

            const title = document.createElement("h3");
            title.textContent = task.title;

            const date = document.createElement("p");
            date.textContent = "Date: " + task.date;

            const priority = document.createElement("p");
            priority.textContent = "Priority: " + task.priority;

            const status = document.createElement("p");
            status.textContent = "Status: " + task.status;

            taskDetails.append(title, date, priority, status);

            // Complete / Incomplete Button
            const toggleButton = document.createElement("button");

            toggleButton.type = "button";

            toggleButton.textContent =
                task.status === "Completed"
                    ? "Mark Incomplete"
                    : "Mark Complete";

            toggleButton.addEventListener("click", () => {

                task.status =
                    task.status === "Completed"
                        ? "Pending"
                        : "Completed";

                saveTasks();
                displayTasks();
            });

            
                // Small Dustbin Delete Icon
const deleteButton = document.createElement("button");

deleteButton.type = "button";
deleteButton.innerHTML = "🗑";
deleteButton.title = "Delete Task";
deleteButton.className = "delete-button";

deleteButton.addEventListener("click", () => {

    tasks = tasks.filter(item => item.id !== task.id);

    saveTasks();
    displayTasks();
});
            taskCard.append(
                taskDetails,
                toggleButton,
                deleteButton
            );

            taskList.appendChild(taskCard);
        });

        updateDashboard();
    }

    // Add New Task
    taskForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const newTask = {
            id: Date.now(),
            title: taskTitle.value.trim(),
            date: taskDate.value,
            priority: taskPriority.value,
            status: "Pending"
        };

        if (!newTask.title) return;

        tasks.push(newTask);

        saveTasks();

        taskForm.reset();

        displayTasks();
    });

    // Search Tasks
    searchInput.addEventListener("input", displayTasks);

    // Filter Tasks
    filterStatus.addEventListener("change", displayTasks);

    // Initial Display
    displayTasks();
});