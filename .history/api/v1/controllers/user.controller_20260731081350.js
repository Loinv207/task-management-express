const Task = require("../models/task.model")
const md5 = require("md5")

// [POST] /api/v1/users/register
module.exports.register = async (req, res) => {
    req.body.password = md5(req.body.password);

    const existEmail = await findOne({
        email: req.body.email,
        deleted: false
    })
}


