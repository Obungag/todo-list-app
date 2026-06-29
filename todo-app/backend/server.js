require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

let localTodos = [];

app.get('/todos', async (req, res) => {
    res.json(localTodos);
});

app.post('/todos', async (req, res) => {
    const newTodo = {
        id: Math.random().toString(36).substring(2, 11),
        text: req.body.text,
        completed: false
    };
    localTodos.push(newTodo);
    res.status(201).json(newTodo);
});

app.put('/todos/:id', async (req, res) => {
    const { id } = req.params;
    const todo = localTodos.find(t => t.id === id);
    if (todo) {
        todo.completed = req.body.completed;
        return res.json({ success: true });
    }
    res.status(404).json({ success: false, error: 'Not found' });
});

app.delete('/todos/:id', async (req, res) => {
    const { id } = req.params;
    localTodos = localTodos.filter(t => t.id !== id);
    res.json({ success: true });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
