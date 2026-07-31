const mongoose = require("mongoose")
const slug = require('mongoose-slug-updater');
mongoose.plugin(slug);

const taskSchema = new mongoose.Schema({
    
});

const Task = mongoose.model('Task', taskSchema, "tasks")

module.exports = Task;