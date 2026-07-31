
const taskRoutes = require("./task.route")


module.exports = (app) => {
    const version = "/api/v1";
    
    app.use("/api/v1/tasks", taskRoutes)
}