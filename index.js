// variables
const addTask = document.getElementById("add");
const taskInput = document.getElementById("task-input");
const tasksContainer = document.getElementById("tasks-container");

// event listener for adding a task
addTask.addEventListener("click", function () {
  if (taskInput.value === "") {
    alert("Enter a task to add");
    return;
  }

  let taskDiv = document.createElement("div");
  taskDiv.classList.add("task");
  taskDiv.textContent = taskInput.value;

  // create delete button
  let taskDelete = document.createElement("button");
  taskDelete.innerHTML = `<i class="fa-solid fa-trash"></i>`;
  taskDelete.classList.add("delete");
  taskDelete.addEventListener("click", function () {
    taskDiv.remove();
  });

  //   create finish button
  let taskFinish = document.createElement("button");
  taskFinish.innerHTML = `<i class="fa-solid fa-check"></i>`;
  taskFinish.classList.add("check");
  taskFinish.addEventListener("click", function () {
    taskDiv.classList.toggle("finished");
  });

  //   append elements to the task div
  tasksContainer.appendChild(taskDiv);
  taskDiv.append(taskDelete, taskFinish);

  //   clear the input field
  taskInput.value = "";
});
