const express = require('express')
const Router = express.Router()
const usercontroller = require('../controllers/usercontroller')
const router = require('./bookrouter')

router.post('/register',usercontroller.Registeruser)
router.post('/login',usercontroller.Createlogin)

module.exports=Router