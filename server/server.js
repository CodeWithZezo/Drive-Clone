const express = require('express')
const cors = require('cors')
const userRouter= require('./routes/user.routes')
const indexRouter = require('./routes/index.routes');
const dotenv=require('dotenv')
const connectToDB = require('./config/db')
const cookieParser = require('cookie-parser')



dotenv.config()
connectToDB()
const app = express()
app.use(cookieParser())
app.use('/uploads', express.static('uploads'));
app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.use(cors({
  origin: 'http://localhost:5173', // 👈 Your React app's origin
  credentials: true               // 👈 Allow cookies to be sent/received
}));

app.use('/user', userRouter)
app.use('/', indexRouter);

app.listen(3000,()=>{
    console.log("server Running")
})
