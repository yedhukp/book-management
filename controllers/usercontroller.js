const User = require('../model/usermodel')
const bycrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const sendmail = require('../utils/sendmail')

const Registeruser = async(req,res)=>{
    try {
        const {name,email,password,number} = req.body
        let user = await User.findOne({email})
        if (user) {
            return res.json({msg:"user exist"})
        } else {
            let saltround = 10
            let hashedpassword = await bycrypt.hash(password,saltround)
            let newuser = new User({
                name,email,
                password:hashedpassword,
                number
            })
            const payload = {
                user : {id: newuser._id}
            }
            const token = jwt.sign(payload,process.env.JWT_SECRET,{expiresIn:"30m"})
            newuser.save()
            const message = ` <p>Hello, you have been registered successfully!</p>`;
            await sendmail(email,'Registration success',message)
            res.status(201).json({message:"user successfully registerd"})
        }
    } catch (error) {
        console.error('Registration error',error)
        res.status(500).json({msg:"server eror"})
    }
}

const Createlogin = async(req,res)=>{
    const {email,password}= req.body
    let user = await User.findOne({email})
    if (!user) {
        res.status(500).json({msg:"user not found"})
    }
    let oldpassword =user.password
    let comparepassword = await bycrypt.compare(oldpassword,password)
    if (!comparepassword) {
        res.status(500).json({msg:"password is incorrect"})
    }
    const payload ={
        user : {id: user._id}
    }
    const token = jwt.sign(payload,process.env.JWT_SECRET,{expiresIn:"1h"})
    res.cookie('token',token,{
        httponly:true,
        secure:false,
        samesite:'Strict'
    })
    res.status(200).json({msg:"login successfully"})
}
module.exports={Registeruser,Createlogin}