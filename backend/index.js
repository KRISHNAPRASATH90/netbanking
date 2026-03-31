const express=require('express')
const app=express()
require("dotenv").config()
const cors=require("cors")

app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))

const session = require('express-session');
app.use(express.json()); 

app.use(session({
    secret: process.env.SESSION_KEY, 
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false,httpOnly:true,sameSite:"lax" } 
}));

// middleware
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// routes
app.use("/user",require("./routes/userRoute"))
app.use("/admin",require("./routes/adminRoute"))


app.listen(process.env.APP_PORT,(err)=>{
    err?console.log(err):console.log(`server is running on port http://localhost:${process.env.APP_PORT}`)
})
