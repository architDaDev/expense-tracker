
import jwt from 'jsonwebtoken'
import '../config/config.js'



const authMiddleware =  (req, res, next)=>{
  const token = req.cookies.token
  if(!token){
   return (  res.status(404).send("login/sign-up"))
  }
  else{
    try {
    req.user = jwt.verify(token, process.env.JWT_SECRET)
    next()
    } catch(err) {
      res.status(500).send("something went wrong")
    }
  }
}

export {authMiddleware}