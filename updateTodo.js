const Todo = require("../models/ToDo");

//define route handler
exports.updateToDo = async (req, res) => {
    try {
        //fetch all todo items from the DB
        const {id}= req.params;
        const {title, description}= req.body;

        const todo = await Todo.findByIdAndUpdate(
            {_id:id},
            {title,description,updatedAt:Date.now()},
        )

        //send response
        res.status(200)
        .json({
            success:true,
            data:todo,
            message:"Updated successfully",

        })

    } catch (err) {
        console.error(err);
        res.status(500)
        .json({
            success:false,
            error:err.message,
            message:"Server Error"
        })

    }
};

