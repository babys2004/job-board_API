import db from '../db.js'

export const getCategoryModel = async () => {
  const result = await db.query(' select * from category')
  return result.rows
}

export const findCategory = async (category) => {
  const result = await db.query(' select id from category where name = $1 ' , [category])
  return result.rows
}

export const newJobsModel = async (name,employer_id,category_id,location,salary_price,salary,describe) => {
  const params = [name,employer_id,category_id,location,salary_price,salary,describe]
  const result = await db.query("insert into vacancy (name ,employer_id ,category_id ,location ,salary_price ,salary ,describe) values ($1,$2,$3,$4,$5,$6,$7) returning *",params)
  return result.rows
}

export const getJobsModel = async (category , name , welayat , saher , min , max , salary , sort , order) => {
  let query = 'select vacancy.id , vacancy.name , vacancy.describe  , vacancy.location , vacancy.salary_price , vacancy.salary , category.name as category , employer.username from vacancy join category on vacancy.category_id = category.id join employer on vacancy.employer_id = employer.id '
  let conditional = []
  let params = []
  let index = 1
  if( name || welayat || saher || min || max || salary || category) {
    query += ' where '
  }
  if(category){
    const category_id = await findCategory(category)  
    if(category_id.length < 1){
      return 'category not found!'
    }
    conditional.push(` category_id = $${index} `)
    params.push(category_id[0].id)
    index++
  }
  if(name){
    conditional.push(` name = $${index} `)
    params.push(name)
    index++
  }
  if(salary){
    conditional.push(` salary = $${index} `)
    params.push(salary)
    index++
  }
  if(min){
    conditional.push(` salary_price > $${index} `)
    params.push(min)
    index++
  }
  if(max){
    conditional.push(` salary_price < $${index} `)
    params.push(max)
    index++
  }
  if(welayat){
    conditional.push(` location like $${index} || '%' `)
    params.push(welayat.trim().toLowerCase())
    index++
  }
  if(saher){
    conditional.push(` location like '%' || $${index} `)
    params.push(saher.trim().toLowerCase())
    index++
  }

  let queryParams = conditional.join('and')


  if(sort && order){
    if(order){
      queryParams += ` order by ${sort} ${order}`
    } else{
      queryParams = ` order by ${sort} asc`
    }
  }
  
  console.log(query + queryParams)
  const result = await db.query(query + queryParams , params)
  return result.rows
}

export const findJobsModel = async (id) => {
  const result = await db.query('select * from vacancy where id = $1' , [id])
  return result.rows
}

export const getJobsIdModel = async (id) => {
  const result = await db.query('select employer_id from vacancy where id = $1' , [id])
  return result.rows
}

export const updateJobsModel = async (name,category_id,location,salary_price,salary,describe , id) => {
  const params = [name,category_id,location,salary_price,salary,describe , id]
  const result = await db.query(" update vacancy set name = $1 , category_id = $2 , location = $3 , salary_price = $4 , salary = $5 , describe = $6 where id = $7  returning * ", params)
  return result.rows
}

export const deleteJobsModel = async (id) => {
  const deleteSv = await db.query(' delete from sv where vacancy_id = $1' , [id])
  const result = await db.query(" delete from vacancy where id = $1 returning *",[id])
  return result.rows
}

export const findSeeker = async (user_id) => {
  const result = await db.query(' select username , phonenumber , location , birthday from seeker where id = $1' , [user_id])
  return result.rows
}

export const checkSVModel = async (id,username) => {
  const result = await db.query('select id , name from sv where id = $1 and name = $2' , [id,username])
  return result.rows
}

export const addApplyModel = async (name , phonenumber , vacancy_id , location , birthday , employer_id) => {
  const params = [name , phonenumber , vacancy_id , location , birthday , employer_id]
  const result = await db.query(' insert into sv (name , phonenumber , vacancy_id , location , birthday , employer_id) values ($1,$2,$3,$4,$5,$6) returning *' , params)
  return result.rows
}

export const getOwnJobsModel = async (user_id) => {
  const result = await db.query(' select vacancy.id, vacancy.name , location , salary_price , salary , describe , category.name from vacancy join category on vacancy.category_id = category.id where employer_id = $1',[user_id])
  return result.rows
}

export const getApply = async (user_id , min , max) => {
  let year = new Date().getFullYear()
  let index = 2;
  let params =[user_id]
  let query = " select *  from sv where employer_id = $1"
  if(min){
    query += ` and EXTRACT(YEAR FROM sv.birthday) > $${index}`
    params.push(year - min)
    index++
  }
  if(max){
    query += ` and EXTRACT(YEAR FROM sv.birthday) < $${index}`
    params.push(year - max)
    index++
  }
  const result = await db.query(query,params)
  return result.rows
}