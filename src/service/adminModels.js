import db from '../db.js'


export const findCategory = async (category) => {
  const result = await db.query(' select id from category where name = $1 ' , [category])
  return result.rows
}

export const newAdminModel = async (username , password , phonenumber) => {
  const result = await db.query(' insert into admin (admin , password , phonenumber) values ($1,$2,$3) returning * ' , [username , password , phonenumber])
  return result.rows
}

export const getJobsModel = async (category , name , welayat , saher , min , max , salary , sort , order) => {
  let query = 'select vacancy.id , vacancy.name , location , salary_price , salary , category.name as category , employer.username from vacancy join category on vacancy.category_id = category.id join employer on vacancy.employer_id = employer.id '
  let conditional = []
  let params = []
  let index = 1
  if(category || name || welayat || saher || min || max || salary) {
    query += ' where '
  }
  if(category){
    const category_id = await findCategory(category)  
    if(category_id.length < 1){
      return 'category not found!'
    }
    conditional.push(` category_id = $${index} `)
    params.push(category_id[0])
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
  const result = await db.query(query + queryParams , params)
  return result.rows
}

export const deleteJobsModel = async (id) => {
  const deleteSv = await db.query(' delete from sv where vacancy_id = $1 returning *' , [id])
  const result = await db.query(' delete from vacancy where id = $1 returning *',[id])
  return result.rows
}

export const getEmployerModel = async () => {
  const result = await db.query(' select * from employer')
  return result.rows
}

export const getSeekerModel = async () => {
  const result = await db.query(' select * from seeker')
  return result.rows
}

export const deleteEmployerModel = async (id) => {
  const sv = await db.query(' delete from sv where employer_id = $1 returning *', [id])
  const vacancy = await db.query(' delete from vacancy where employer_id = $1 returning *' , [id])
  const result = await db.query(' delete from employer where id = $1 returning *',[id])
  return result.rows
}

export const deleteSeekerModel = async (id) => {
  const username = await db.query(' select username from seeker where id = $1' , [id])
  const sv = await db.query(' delete from sv where name = $1 returning *',[username.rows[0].username])
  const result = await db.query(' delete from seeker where id = $1 returning *',[id])
  return result.rows
}