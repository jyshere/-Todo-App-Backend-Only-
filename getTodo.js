const Todo = require("../models/ToDo");

//define route handler
exports.getToDo = async (req, res) => {
    try {
        //fetch all todo items from the DB
        const todos= await Todo.find({});

        //send response
        res.status(200)
        .json({
            success:true,
            data:todos,
            message:"Data fetched successfully",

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

exports.getToDoById =async(req,res)=>{
    try {
        //fetch ToDo item basis on ID
       const id=req.params.id;
       const todo= await Todo.findById({_id:id})
       
       //Data not found
       if(!todo){
        return res.status(404).json({
            success:false,
            message:"No data found with Given id",
        })
       }
       //Data Found
       res.status(200).json({
        success:true,
        data:todo,
        message: `Todo ${id} data Successfully fetched`, 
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

}