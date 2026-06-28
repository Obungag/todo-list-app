const todoInput = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');
const API_URL = 'http://localhost:3000/todos';

async function loadTodos() {
    const res = await fetch(API_URL);
    const todos = await res.json();
    todoList.innerHTML = '';
    todos.forEach(todo => renderTodo(todo));
}

function renderTodo(todo) {
    const li = document.createElement('li');

    const textSpan = document.createElement('span');
    textSpan.textContent = todo.text;
    if (todo.completed) textSpan.classList.add('completed');
    
    textSpan.addEventListener('click', async () => {
        await fetch(`${API_URL}/${todo.id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ completed: !todo.completed })
        });
        loadTodos();
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Удалить';
    deleteBtn.classList.add('delete-btn');
    deleteBtn.addEventListener('click', async () => {
        await fetch(`${API_URL}/${todo.id}`, { method: 'DELETE' });
        loadTodos();
    });

    li.appendChild(textSpan);
    li.appendChild(deleteBtn);
    todoList.appendChild(li);
}

async function addTodo() {
    const taskText = todoInput.value.trim();
    if (taskText === '') return;

    await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: taskText })
    });

    todoInput.value = '';
    loadTodos();
}

addBtn.addEventListener('click', addTodo);
todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTodo();
});

loadTodos();
