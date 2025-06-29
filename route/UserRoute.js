const express=require("express");
const route=express.Router();

const UserController=require("../controller/UserController");

route.get("/home", UserController.Home);
route.get("/adduser", UserController.AddUser);
route.get("/createtask", UserController.CreateTask);
route.get("/display", UserController.Display);
route.get("/download", UserController.Download);


route.post("/add", UserController.CreateUser);
route.post("/addtask", UserController.AddTask);




module.exports=route;