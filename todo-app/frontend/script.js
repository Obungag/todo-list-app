const API_URL = 'http://localhost:3000/todos';

let model = {
    todos: []
};

function view(currentModel) {
    const todoList = document.getElementById('todo-list');
    if (!todoList) return;
    
    todoList.innerHTML = (currentModel.todos || []).map(todo => `
        <li>
            <span class="${todo.completed ? 'completed' : ''}" onclick="dispatch('TOGGLE_TODO', { id: '${todo.id}', completed: ${todo.completed} })">
                ${todo.text}
            </span>
            <button class="delete-btn" onclick="dispatch('DELETE_TODO', '${todo.id}')">Удалить</button>
        </li>
    `).join('');
}

async function update(action, data) {
    switch (action) {
        case 'SET_TODOS':
            model.todos = Array.isArray(data) ? data : [];
            break;

        case 'ADD_TODO':
            if (!data) return;
            try {
                const res = await fetch(API_URL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ text: data })
                });
                const newTodo = await res.json();
                
                if (newTodo && !newTodo.error) {
                    model.todos.push(newTodo);
                } else {
                    alert('Ошибка Supabase: ' + (newTodo.error || 'Таблица не найдена'));
                }
            } catch (err) {
                console.error('Ошибка добавления:', err);
            }
            break;

        case 'TOGGLE_TODO':
            try {
                await fetch(`${API_URL}/${data.id}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ completed: !data.completed })
                });
                const todo = model.todos.find(t => t.id === data.id);
                if (todo) todo.completed = !data.completed;
            } catch (err) {
                console.error('Ошибка обновления:', err);
            }
            break;

        case 'DELETE_TODO':
            try {
                await fetch(`${API_URL}/${data}`, { method: 'DELETE' });
                model.todos = model.todos.filter(t => t.id !== data);
            } catch (err) {
                console.error('Ошибка удаления:', err);
            }
            break;
    }
    view(model);
}

window.dispatch = async function(action, data) {
    await update(action, data);
};

async function init() {
    const todoInput = document.getElementById('todo-input');
    const addBtn = document.getElementById('add-btn');

    const handleAdd = () => {
        dispatch('ADD_TODO', todoInput.value.trim());
        todoInput.value = '';
    };

    if (addBtn) addBtn.addEventListener('click', handleAdd);
    if (todoInput) todoInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleAdd();
    });

    try {
        const res = await fetch(API_URL);
        const todos = await res.json();
        dispatch('SET_TODOS', todos);
    } catch (err) {
        console.error('Ошибка загрузки данных:', err);
        view(model);
    }
}

document.addEventListener('DOMContentLoaded', init);
