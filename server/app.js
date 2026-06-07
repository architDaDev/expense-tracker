import './config/config.js'
import express from 'express'
import mongoose from 'mongoose'
import cookieParser from 'cookie-parser'
import cors from 'cors'

const app = express();


import userExpense from './routes/home.js'
import userRegister from './routes/auth.js'

app.use(cookieParser())
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(cors({
 origin: "http://localhost:5173",
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
 credentials: true,
  
}));

mongoose.connect(process.env.MONGO_URI)
try {()=>{console.log('mongoDB is connected')}}
catch {(err)=>{console.log(err)}}

app.use('/api/expenses', userExpense)
app.use('/api/auth', userRegister)


app.listen(process.env.PORT,()=>{
  console.log(`server is running on ${process.env.PORT}`)
});