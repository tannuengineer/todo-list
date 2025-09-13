let taskInput = document.getElementById("taskInput");
let taskList = document.getElementById("taskList");

function addTask() {
    let taskText = taskInput.value.trim();
    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    // Create list item
    let li = document.createElement("li");

    let span = document.createElement("span");
    span.textContent = taskText;

    // Done button
    let doneBtn = document.createElement("button");
    doneBtn.textContent = "Done";
    doneBtn.className = "done";
    doneBtn.onclick = () => {
        span.classList.toggle("completed");
    };

    // Delete button
    let delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.className = "delete";
    delBtn.onclick = () => {
        li.remove();
    };

    // Append to list item
    li.appendChild(span);
    li.appendChild(doneBtn);
    li.appendChild(delBtn);

    // Add list item to task list
    taskList.appendChild(li);

    // Clear input
    taskInput.value = "";
}
