
const taskRoutes = require("./task.route")


module.exports = (app) => {
    app.use(PATH_ADMIN + "/dashboard", dashboardRoutes)
    app.use(PATH_ADMIN + "/products", productRoutes)
}