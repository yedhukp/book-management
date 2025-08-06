const jwt = require ('jsonwebtoken')
const User = require('../model/usermodel')
require('dotenv').config()
const auth = (req,res,next)=>{
    const token = req.cookies.token
    if (token) {
        jwt.verify(token,process.env.JWT_SECRET,(err,user)=>{
            if (err) {
                console.error("JWT verification error",err.message)
                return res.sendstatus(403)
            }
            req.user = user
            next();
        })
    } else {
        res.sendstatus(401)
    }
}
module.exports={auth}
