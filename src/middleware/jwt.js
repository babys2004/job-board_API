import jwt from "jsonwebtoken"
  export const generateToken = (userId,userRole) => {
    const token = jwt.sign({id:userId , role:userRole},process.env.JWT_SECRET , {expiresIn : "24h"})
    return token
  }

    export const generateAdminToken = (userId,userRole) => {
    const token = jwt.sign({id:userId , role:userRole},process.env.JWT_SECRET)
    return token
  }
  export const verifyToken = (req,res,next) => {
    const auth = req.headers.authorization
    const authToken = auth?.split(' ')[1]
    if(!auth && !authToken){
      return res.status(400).json('Token yok')
    }

    jwt.verify(authToken , process.env.JWT_SECRET , (err,user) => {
      if(err){ return res.status(400).json('token nadogry ya-da wagty doldy')}
      else{
       req.user = user
       next()
      }
    })
    
    
  }