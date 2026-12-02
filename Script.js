
// Select HTML elements
const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");

// Add a new task
taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    // Create a new list item
    const listItem = document.createElement("li");

    // Display task text
    const taskName = document.createElement("span");
    taskName.textContent = taskText;

    // Create delete button
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";

    // Delete task when clicked
    deleteButton.addEventListener("click", function() {
        listItem.remove();
    });

    // Add elements to the task list
    listItem.appendChild(taskName);
    listItem.appendChild(deleteButton);

    taskList.appendChild(listItem);

    // Clear input field
    taskInput.value = "";
});
