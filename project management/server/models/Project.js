const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String },
    client: { type: String },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    members: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    status: {
        type: String,
        enum: ['Planning', 'Active', 'On Hold', 'Completed'],
        default: 'Planning'
    },
    category: { type: String },
    dueDate: { type: Date },
    progress: { type: Number, default: 0 },

    // New fields for AI Project Wizard
    techStack: [{ type: String }],
    teamConfig: [{
        email: String,
        role: String,
        skills: [String]
    }],
    aiPlan: {
        summary: String,
        milestones: [{
            title: String,
            date: String,
            description: String
        }],
        risks: [{
            risk: String,
            impact: String,
            mitigation: String
        }],
        userStories: [{
            title: String,
            points: Number,
            priority: String
        }],
        riskScore: Number
    },

    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Project', ProjectSchema);
