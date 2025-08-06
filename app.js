const express = require('express')
const app = express()
const cookieparser = require('cookie-parser')
const db = require('./config/db')
require('dotenv').config()
db()

const userrouter = require('./routers/userrouter')
const bookrouter = require('./routers/bookrouter')

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cookieparser())

app.use('/', userrouter)     
app.use('/books', bookrouter)

app.listen(3000,()=>console.log('server is running'))