import { Router } from "express";
import { createTodo, getAllTodo, getTodoById, updateTodoById, deleteTodoById } from '../controller/todo.controller.js';

const router = Router();

router.route('/').get(getAllTodo).post(createTodo);
router.route('/:id').get(getTodoById).put(updateTodoById).delete(deleteTodoById);

export default router;