const express = require("express")

const router = express.Router();

const controller = require("../controllers/task.controller")

router.post("/", controller.index)



module.exports = router