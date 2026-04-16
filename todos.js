const express= require("express");
const router= express.Router();

//import controller
const{createToDo} =require("../controllers/createTodo");
const{getToDo,getToDoById} =require("../controllers/getTodo");
const { updateToDo } = require("../controllers/updateTodo");
const { deleteToDo } = require("../controllers/deleteTodo");

//define api route
router.post("/createTodo",createToDo);
router.get("/getTodo",getToDo);
router.get("/getTodo/:id", getToDoById);
router.put("/updateTodo/:id", updateToDo);
router.delete("/deleteTodo/:id", deleteToDo);

module.exports=router;