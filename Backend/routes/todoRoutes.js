const express = require('express');
const router = express.Router();
const {
  getTodos,
  getTodo,
  createTodo,
  updateTodo,
  deleteTodo,
  toggleTodo,
} = require('../controllers/todoController');
const { protect } = require('../middleware/authMiddleware');

// Apply protect middleware to all routes
router.use(protect);

// @route   GET/POST /api/todos
router.route('/')
  .get(getTodos)           // Get all todos for logged-in user
  .post(createTodo);       // Create new todo

// @route   GET/PUT/DELETE /api/todos/:id
router.route('/:id')
  .get(getTodo)            // Get single todo
  .put(updateTodo)         // Update todo
  .delete(deleteTodo);     // Delete todo

// @route   PATCH /api/todos/:id/toggle
router.route('/:id/toggle')
  .patch(toggleTodo);      // Toggle todo completion

module.exports = router;
