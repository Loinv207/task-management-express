const express = require("express")
require("dotenv").config();
const database = require("./config/database")

const Task = require("./api/v1/models/task.model.js")

const route = require("./api/v1/routes/index.route.js")

database.connect();

const app = express();
const port = process.env.PORT;


route(app);



app.listen(port, () => {
    console.log(`App listening on port ${port}`);
});