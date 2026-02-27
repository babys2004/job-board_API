  import bcrypt from 'bcrypt'
import { getJobsModel , newAdminModel , deleteJobsModel, getEmployerModel, deleteEmployerModel, getSeekerModel, deleteSeekerModel } from '../service/adminModels.js'
import { generateAdminToken } from '../middleware/jwt.js'
  
  export const getJobs = async (req,res) => {
    const {category , name , welayat , saher , min , max , salary , sort , order } = req.query
    const allJobs = await getJobsModel(category , name , welayat , saher , min , max , salary , sort , order)
    res.status(200).json(allJobs)
  }


  export const deleteJobs = async (req,res) => {
    const id = req.params.id
    const deleteJobs = await deleteJobsModel(id)
    res.status(200).json(['delete jobs!',deleteJobs])
  }

  export const newAdmin = async (req,res) => {
    const {username , phonenumber , password} = req.body
    if(!username || !phonenumber || !password){
      res.status(400).json('not full info')
    }
    const saltRounds = 10
    const hashPassword = await bcrypt.hash(password , saltRounds)
    const addAdmin = await newAdminModel(username,phonenumber,hashPassword)
    const token = generateAdminToken(addAdmin[0].id , 'admin')
    res.status(200).json(['registration succesfully !' , token])
  }

  export const getEmployer = async (req,res) => {
    const user = await getEmployerModel()
    res.status(200).json(user)
  }

  export const deleteEmployer = async (req,res) => {
    const id = req.params.id
    const user = await deleteEmployerModel(id)
    res.status(200).json(['delete succesfully!',user])
  }

  export const getSeeker = async (req,res) => {
    const user = await getSeekerModel()
    res.status(200).json(user)
  }

  export const deleteSeeker = async (req,res) => {
    const id = req.params.id
    const user = await deleteSeekerModel(id)
    res.status(200).json(['delete succesfully!',user])

  }