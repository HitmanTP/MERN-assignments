function addTodo() {
  const input = document.getElementById("todoInput");
  const todoText = input.value.trim();

  if (todoText === "") {
    alert("Please enter a todo");
    return;
  }

  // Create list item
  const li = document.createElement("li");
  li.className = "list-group-item";

  // Create span for text
  const span = document.createElement("span");
  span.innerText = todoText;

  // Create delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.innerText = "Delete";
  deleteBtn.className = "btn btn-danger btn-sm";

  deleteBtn.onclick = function () {
    li.remove(); // removes the todo
  };

  li.appendChild(span);
  li.appendChild(deleteBtn);

  document.getElementById("todoList").appendChild(li);

  input.value = "";
}
