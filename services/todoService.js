var todos = require("../Dummy/todos");
async function getAllTodos() {
  return todos;
}

async function getTodoById(id) {
  return todos[id];
}
async function saveTodo(payload) {
    return payload;
}
async function updateTodo(id,payload) {
    
}

module.exports = {
  getAllTodos,
  getTodoById,
  saveTodo,
  updateTodo,
};
