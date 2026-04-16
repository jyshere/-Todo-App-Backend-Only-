const Todo = require("../models/ToDo");

//define route handler
exports.createToDo = async (req, res) => {
    try {
        //extract title and description from the request body
        const { title, description } = req.body;

        //create a new Todo obj and insert it into the DB
        const response = await Todo.create({ title, description }); // ✅ fixed

        //send json response with success flag
        res.status(200).json({
            success: true,
            data: response,
            message: "Entry created successfully"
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