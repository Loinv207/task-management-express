
const taskRoutes = require("./task.route")
const userRoutes = require("./user.route")

const authMiddleware = require("../middlewares/auth.middleware")


module.exports = (app) => {
    const version = "/api/v1";

    app.use(version + "/tasks",require taskRoutes)
    app.use(version + "/users", userRoutes)
}