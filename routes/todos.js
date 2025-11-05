var express = require('express');
var router = express.Router();
let todoController=require('../controller/todoController');
router.get('/',todoController.getAllTodos);
router.get('/:id',todoController.getTodoById);
router.post('/',todoController.saveTodo);
router.put('/:id',todoController.updateTodo);
module.exports = router;
