const { default: mongoose } = require("mongoose");
let todoService = require("../services/todoService");
async function getAllTodos(req, res, next) {
  let todos = await todoService.getAllTodos();
  res.status(200).json({
    message: "Success",
    data: todos,
  });
}

async function getTodoById(req, res, next) {
  const id = req.params.id;
  try {
    let todo = await todoService.getTodoById(id);
    res.status(200).json({
      message: "Success",
      data: todo,
    });
  } catch (err) {
    res.status(500).send("Something went wrong");
  }
}
async function saveTodo(req, res, next) {
  let payload = req.body;
  try {
    let todo = await todoService.saveTodo(payload);
    res.status(201).json({
      message: "Success",
      data: todo,
    });
  } catch (err) {
    if (err instanceof mongoose.Error.ValidationError) {
      res.status(400).json({
        errro: err,
      });
    } else {
      res.status(500).json({
        error: err,
      });
    }
  }
}
async function updateTodo(req, res, next) {
  const id = req.params.id;
  let payload = req.body;
  // try {
    let updateTodo = await todoService.updateTodo(id, payload);
    res.status(200).json({
      message: "Success",
      data: updateTodo,
    });
  // }catch (err) {
  //   return res.status(500).json({ error: err.message });
  // }
}

module.exports = {
  getAllTodos,
  getTodoById,
  saveTodo,
  updateTodo,
};
