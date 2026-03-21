const express = require('express');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// In-memory store
let todos = [
  { id: uuidv4(), text: 'Learn Docker', completed: true },
  { id: uuidv4(), text: 'Set up GitHub Actions', completed: true },
  { id: uuidv4(), text: 'Build a Todo app', completed: false },
];

// GET all todos
app.get('/api/todos', (req, res) => {
  res.json(todos);
});

// POST create todo
app.post('/api/todos', (req, res) => {
  const { text } = req.body;
  if (!text || text.trim() === '') {
    return res.status(400).json({ error: 'Text is required' });
  }
  const todo = { id: uuidv4(), text: text.trim(), completed: false };
  todos.push(todo);
  res.status(201).json(todo);
});

// PATCH toggle complete
app.patch('/api/todos/:id', (req, res) => {
  const todo = todos.find(t => t.id === req.params.id);
  if (!todo) return res.status(404).json({ error: 'Todo not found' });
  todo.completed = !todo.completed;
  res.json(todo);
});

// DELETE todo
app.delete('/api/todos/:id', (req, res) => {
  const index = todos.findIndex(t => t.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Todo not found' });
  todos.splice(index, 1);
  res.json({ message: 'Deleted' });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', totalTodos: todos.length });
});

app.listen(PORT, () => {
  console.log(`[todo-app] Server running on port ${PORT}`);
});

module.exports = app;
