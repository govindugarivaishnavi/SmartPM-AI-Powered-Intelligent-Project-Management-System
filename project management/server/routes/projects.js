const express = require('express');
const router = express.Router();
const { getProjects, getProject, createProject, updateProject, deleteProject, inviteMember } = require('../controllers/projectController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
    .get(protect, getProjects)
    .post(protect, createProject);

router.post('/invite', protect, inviteMember);

router.route('/:id')
    .get(protect, getProject)
    .put(protect, updateProject)
    .delete(protect, deleteProject);

module.exports = router;
