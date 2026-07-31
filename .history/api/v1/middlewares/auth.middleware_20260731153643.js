module.exports.requireAuth = async (req, res, next) => {
    // if(req.headers.authorization) {
    //     const token = req.headers.authorization.split(" ")[1];
    //     console.log(token)

    //     next();
    // } else {
    //     res.json({
    //         code: 400,
    //         message: "Vui lòng gửi kèm token!"
    //     })
    // }

    console.log("ok")
    next();
}