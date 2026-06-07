import User from '../models/userModel.js'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import '../config/config.js'

// creating sign-up

const signUp = async (req, res)=>{
  try {
  const {name, email, password, mobile}= req.body
  const hashedPassword = await bcrypt.hash(password, 10)
  const UserDetails = await User.create({name, email, password: hashedPassword, mobile})
    res.send("user created")
  } catch(err){
    res.status(500).send(err)
  }
}

// creating a login

const login = async (req, res)=>{
  try{
    const {email, password}= req.body
   const userMail = await User.findOne({email})
   if(!userMail){
    return res.status(404).send("user not found")
   } 
   const isMatch =await bcrypt.compare(password, userMail.password)
   if(!isMatch){
    return res.status(401).send('invalid password')
   }
   else{
    const token = jwt.sign({ id: userMail._id }, process.env.JWT_SECRET, { expiresIn: '7d' })
  res.cookie('token', token, { httpOnly: true })
  res.send('login successful')
   }

  }
  catch(err) {
    res.status(500).send(err)
  }
}

export { signUp, login}