const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');

// Load tasks from Local Storage on startup
let tasks = JSON.parse(localStorage.getItem('myTodos')) || [];

function renderTasks() {
    todoList.innerHTML = '';
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${task}</span>
            <button onclick="deleteTask(${index})">Delete</button>
        `;
        todoList.appendChild(li);
    });
    localStorage.setItem('myTodos', JSON.stringify(tasks));
}

addBtn.addEventListener('click', () => {
    if (input.value.trim() !== "") {
        tasks.push(input.value);
        input.value = '';
        renderTasks();
    }
});

function deleteTask(index) {
    tasks.splice(index, 1);
    renderTasks();
}

renderTasks(); // Initial render