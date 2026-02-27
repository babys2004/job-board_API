import { findCategory, findJobsModel, getJobsModel, newJobsModel, updateJobsModel , deleteJobsModel, addApplyModel , getOwnJobsModel , getJobsIdModel , getApply , getCategoryModel , findSeeker , checkSVModel } from "../service/jobsModels.js"

export const getCategory = async (req,res) => {
  const allCategory = await getCategoryModel()
  res.status(200).json(allCategory)
}

export const getJobs = async (req,res) => {
  const {category , name , welayat , saher , min , max , salary , sort , order } = req.query
  const allJobs = await getJobsModel(category , name , welayat , saher , min , max , salary , sort , order)
  res.status(200).json(allJobs)
  
}

export const newJobs = async (req,res) => {
  const { name , welayat , saher , category , salary_price , salary , describe } = req.body
  const location = welayat.trim().toLowerCase() + '-' + saher.trim().toLowerCase()
  const category_id = await findCategory(category)
  const employer_id = req.user.id
  if(category_id.length < 1){
    return res.status(400).json('category tapylmady')
  }
  const addJobs = await newJobsModel(name,employer_id,category_id[0].id,location,salary_price,salary,describe)
  res.json(addJobs)
}

export const updateJobs = async (req,res) => {
  const id = req.params.id
  const { name , welayat , saher , category , salary_price , salary , describe } = req.body
  let location = null
  if(welayat && saher){
    location = welayat.trim().toLowerCase() + '-' + saher.trim().toLowerCase()
  }
  const employer = await findJobsModel(id)
  const category_id = await findCategory(category)
  if(req.user.id != employer[0].employer_id){
    return res.status(403).json('bu wakansiya size degisli dal!')
  }

  const updateVacancy = {
    name: name || employer[0].name,
    category_id: category_id[0] || employer[0].category_id,
    location: location || employer[0].location,
    salary_price: salary_price || employer[0].salary_price,
    salary: salary || employer[0].salary,
    describe: describe || employer[0].describe
  }
  const update = await updateJobsModel(updateVacancy.name,updateVacancy.category_id,updateVacancy.location,updateVacancy.salary_price,updateVacancy.salary , updateVacancy.describe , id)
  res.status(200).json(['succesfully update!' , update])
}

export const deleteJobs = async (req,res) => {
  const id = req.params.id
  const employer = await findJobsModel(id)
  if(req.user.id != employer[0].employer_id){
    return res.status(403).json('bu wakansiya size degisli dal!')
  }
  const deleteVacancy = await deleteJobsModel(id)
  res.status(200).json(['delete succesfully', deleteVacancy])
}


export const apply = async (req,res) => {
  const id = req.params.id
  const userId = req.user.id
  const employer_id = await getJobsIdModel(id)
  const seeker = await findSeeker(userId)
  const checkSV = await checkSVModel(id , seeker[0].username)
  console.log(checkSV)
  if(checkSV.length > 0){
    return res.status(200).json('siz on bu ise zayawka atdynyz!')
  }
  const newApply = await addApplyModel(seeker[0].username , seeker[0].phonenumber , id , seeker[0].location , seeker[0].birthday , employer_id[0].employer_id)
  res.status(200).json(['added succesfully!' , newApply])
}

export const getOwnJobs = async (req,res) => {
  const userId = req.user.id
  const { minAge , maxAge} = req.query
  const allJobs = await getOwnJobsModel(userId)
  const allSV = await getApply(userId , minAge , maxAge)
  console.log(allSV,allJobs)
  const sortByJobs = allJobs.map(item => {
    return {
      "jobs" :item ,
      "svSeekers" : allSV.filter(i =>  item.id == i.vacancy_id)
    }
  })
  res.json(sortByJobs)
}

