function addTodo() {
    const input = document.getElementById('todoInput');
    const ul = document.getElementById('todoList');
    if (input.value === "") return;

    const li = document.createElement('li');
    li.textContent = input.value;
    ul.appendChild(li);
    input.value = "";
}