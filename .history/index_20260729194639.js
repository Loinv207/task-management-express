const express = require("express")
const database = require("./config/database")
database.connect();
require("dotenv").config();

const port = process.env.PORT;
const app = express();



app.get("/tasks", (req, res) => {
    res.send("Danh sách công việc");
})

app.listen(port, () => {
    console.log(`App listening on port ${port}`);
});