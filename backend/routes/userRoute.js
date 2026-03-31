const express=require("express")
const routes=express.Router()
const userController=require("../controller/userController")
const jwt=require("jsonwebtoken")
const jwtAuth=require("../middleware/jwtAuth")
const mid=require("../middleware/usbAuth")
const authMiddleware = require("../middleware/Authmiddleware")



routes.get("/",userController.index)
routes.post("/signup",userController.signup)
routes.post("/login",userController.login)
routes.get("/dashboard",jwtAuth.jwtauth,userController.dashboard)
// routes.post("/createMail",jwtAuth.jwtauth,userController.createMail)
routes.get("/inbox",jwtAuth.jwtauth,userController.inbox)
routes.post("/logout",authMiddleware,userController.logout)
routes.post("/CheckOtp",userController.CheckOtp)
routes.post("/moneyTransfer",jwtAuth.jwtauth,userController.moneyTransfer)
routes.get("/userTransactions",jwtAuth.jwtauth,userController.userTransactions)
routes.get("/getTotp",jwtAuth.jwtauth,userController.getTotp)
routes.get('/test', (req, res) => res.json({ message: "User route working" }));


// const client = twilio(process.env.SMS_SID, process.env.SMS_TEST_TOKEN);



module.exports=routes