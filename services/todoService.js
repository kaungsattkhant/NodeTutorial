const Todo = require("../Model/Todo.js");
async function getAllTodos() {
  return Todo.find();
}

async function getTodoById(id) {
  return Todo.findById(id);
}
async function saveTodo(todo) {
  let newTodo = new Todo(todo);
  return newTodo.save();
}
async function updateTodo(id, todo) {
  let existingTodo = await Todo.findById(id);
  // console.log(existingTodo);
  if (existingTodo) {
    return Todo.findByIdAndUpdate(id, todo, { new: true });
  } else {
    throw new Error(`Todo ${id} not found`);
  }
}

module.exports = {
  getAllTodos,
  getTodoById,
  saveTodo,
  updateTodo,
};
