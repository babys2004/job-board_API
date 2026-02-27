  import bcrypt from "bcrypt"
  import { createEmployee , createEmployer, findUser } from "../service/usersModels.js";
  import { generateToken } from "../middleware/jwt.js";
  export const register = async (req,res) => {
    const { username , password , phonenumber , birthday , welayat , saher  , role} = req.body
    const location = welayat.trim().toLowerCase() + '-' + saher.trim().toLowerCase()
    try{
      const saltRounds = 10
      const hashPassword = await bcrypt.hash(password , saltRounds)
      if(role == "seeker"){
        if(!username || !password || !phonenumber || !birthday || !welayat || !saher){ return res.status(400).json('not full info')}
        const newEmployee = await createEmployee(username , hashPassword , phonenumber , birthday , location)
        const token = generateToken(newEmployee[0].id , role)
        return res.json(['Registration succesfully!' , token])
      } else if(role == "employer"){
        if(!username || !password || !phonenumber){ return res.status(400).json('not full info')}
        const newEmployer = await createEmployer(username , hashPassword , phonenumber)
        const token = generateToken(newEmployer[0].id , role)
        return res.json(['Registration succesfully!' , token])
      } else{
        return res.status(400).json('not found role')
      }
    }catch(error){
      console.log(error)
      if(error.code == '23505'){
        return res.json('bu user onem bar')
      }
      if(error.code == '22007'){
        return res.json('date yalnys')
      }
      if(error.code == '22P02'){
        return res.json('phonenumber dine san bolmaly')
      }
      res.json('yalnys')
    }
  }; 


  export const login = async (req,res) => {
    const { role , username , password} = req.body
    try{
      const user = await findUser(username , role)
      console.log(user)
      if(user.length < 1){
        return res.status(400).json('cannot find user')
      }
      const hashPassword = user[0].password
      if(await bcrypt.compare(password , hashPassword)){
        const token =  generateToken(user[0].id,role)
        res.status(200).json(["succesfully login!",token])
      } else{
        res.status(400).json('wrong password')
      }
      
    }catch(error){
      console.log(error)
      res.json('yalnys')
    }
  }

