//both lines are server instantiating  a server named app
const express = require("express");
const app=express();


//load config from env file into process object
require("dotenv").config();
const PORT= process.env.PORT || 4000;

//middleware toparse json body req
app.use(express.json());

//import todo routes
const todoRoutes= require("./routes/todos");

//mount todo api route
app.use("/api/v1",todoRoutes);

app.listen(PORT,()=>{
    console.log(`App is running Successfully at ${PORT}`)
});

//connect to the database
const dbconnect = require("./config/database");
dbconnect();

//default route
app.get("/",(req,res)=>{
    res.send(`<h1>This is home page</h1>`);
})