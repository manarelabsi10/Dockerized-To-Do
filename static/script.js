function addTask() {
  let input = document.getElementById("taskInput");
  let taskText = input.value.trim();

  if (taskText === "") return;

  let li = document.createElement("li");
  li.innerHTML = `${taskText} <span onclick="removeTask(this)">×</span>`;
  li.addEventListener("click", function () {
    li.classList.toggle("checked");
  });

  document.getElementById("taskList").appendChild(li);
  input.value = "";
}

function removeTask(element) {
  element.parentElement.remove();
}
