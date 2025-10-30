let todoService = require("../services/todoService");
async function getAllTodos(req, res, next) {
    console.log('get all');
  let todos = await todoService.getAllTodos();
  res.json(todos);
}

async function getTodoById(req, res, next) {
  const id = req.params.id;
  let todo = await todoService.getTodoById(id);
  res.json(todo);
}
async function saveTodo(req, res, next) {
  let payload = req.body;
  let todo = await todoService.saveTodo(payload);
  res.status(201).json(todo);
}
async function updateTodo(req, res, next) {
  const id = req.params.id;
  let payload = req.body;
  let todo = await todoService.updateTodo(id, payload);
  res.json(todo);
}

module.exports = {
  getAllTodos,
  getTodoById,
  saveTodo,
  updateTodo,
};
