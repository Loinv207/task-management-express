
const taskRoutes = require("./task.route")


module.exports = (app) => {
    const version = "/api/"
    app.use("/api/v1/tasks", taskRoutes)
}