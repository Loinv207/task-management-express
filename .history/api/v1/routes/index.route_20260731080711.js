
const taskRoutes = require("./task.route")


module.exports = (app) => {
    const version = 
    app.use("/api/v1/tasks", taskRoutes)
}