const adminController=require("../controller/adminController")
const express=require("express")
const routes=express.Router()

routes.post("/",adminController.index)
routes.get("/sessionAuth",adminController.sessionAuth)
routes.get("/physicalkey",adminController.physicalkey)
routes.post("/createUser",adminController.CreateUser)
routes.get("/viewCustomers",adminController.viewCustomers)
routes.get("/logout",adminController.logout)
routes.post('/BankDeposit',adminController.BankDeposit)
routes.get('/viewaccountHolders',adminController.viewaccountHolders)

module.exports=routes