const express = require("express")
const app = express();
require("dotenv").config();

const port = process.env.PORT;


const database = require("./config/database")
database.connect();

app.get("/tasks", (req, res) => {
    res.send("Danh sách công việc");
})

app.listen(port, () => {
    console.log(`App listening on port ${port}`);
});