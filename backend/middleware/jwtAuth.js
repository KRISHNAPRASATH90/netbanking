const jwt=require("jsonwebtoken")

const jwtauth=(req,res,next)=>{
    const authHead=req.headers["authorization"]
    if(authHead){
        const token=authHead.split(" ")[1]
        jwt.verify(token,process.env.JWT_SECRET_KEY,(err,user)=>{
            if(err){
                res.status(403).json({
                    "message":"unauthorized"
                })
            }else{
                req.user=user
                next()
            }
        })
    }else{
        res.status(401).json({
            "message":"unauthorized"
        })
    }
}

module.exports={jwtauth}