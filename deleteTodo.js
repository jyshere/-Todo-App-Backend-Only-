const Todo = require("../models/ToDo");

//define route handler
exports.deleteToDo = async (req, res) => {
    try {
        
        const {id} = req.params;

        //deleting using the function
        await Todo.findByIdAndDelete(id); 

        //send json response with success flag
        res.status(200).json({
            success: true,
            data:Todo,
            message: "Entry Deleted successfully"
        });

    } catch (err) {
        console.error(err);

        res.status(500).json({
            success: false,
            data: "internal server error",
            message: err.message
        });
    }
};