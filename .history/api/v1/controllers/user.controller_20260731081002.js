// [POST] /api/v1/users/register
module.exports.register = async (req, res) => {
    try {
        const id = req.params.id;

        const task = await Task.findOne({
            _id: id,
            deleted: false
        });

        res.json(task)
    } catch (error) {
        res.json("Không tìm thấy!")
    }
}


