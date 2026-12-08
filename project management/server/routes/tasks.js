const express = require('express');
const router = express.Router();
const { getAllTasks, getTasks, createTask, updateTask, deleteTask } = require('../controllers/taskController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
    .get(protect, getAllTasks)
    .post(protect, createTask);

router.route('/:projectId')
    .get(protect, getTasks);

router.route('/:id')
    .put(protect, updateTask)
    .delete(protect, deleteTask);

module.exports = router;
