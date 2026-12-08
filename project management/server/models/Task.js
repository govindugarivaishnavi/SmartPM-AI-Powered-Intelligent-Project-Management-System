const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String },
    project: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
    assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    status: {
        type: String,
        enum: ['Backlog', 'To Do', 'In Progress', 'Review', 'Done', 'Pending', 'Completed'],
        default: 'To Do'
    },
    priority: {
        type: String,
        enum: ['Low', 'Medium', 'High', 'Critical'],
        default: 'Medium'
    },
    type: {
        type: String,
        enum: ['Story', 'Bug', 'Task'],
        default: 'Story'
    },
    points: { type: Number, default: 0 },
    sprint: { type: String, default: 'Sprint 1' },
    tags: [{ type: String }],
    skills: [{ type: String }],
    dueDate: { type: Date },
    aiSuggestions: { type: String }, // For future AI task breakdown storage
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Task', TaskSchema);
