import db from '../db.js'

export const createEmployee = async (username , password , phonenumber , birthday , location) => {
  const params = []
  params.push(username , password , phonenumber , birthday , location)
  const result = await db.query(' insert into seeker (username,password,phonenumber,birthday,location) values ($1,$2,$3,$4,$5) returning id' , params)
  return result.rows
}

export const createEmployer = async (username, password , phonenumber) => {
  const params = [] 
  params.push(username, password , phonenumber)
  const result = await db.query(' insert into employer (username,password,phonenumber) values ($1,$2,$3) returning id' , params)
  return result.rows

}


export const findUser = async(username , role) => {
  let result = null
  if(role == 'employer'){
    result = await db.query(' select password , id from employer where username = $1' , [username])
  } else if(role == 'seeker'){
    result = await db.query(' select password , id from seeker where username = $1' , [username])
  }
  return result.rows
}