import express from "express";
import cors from 'cors'
import dotenv from 'dotenv'

import { swaggerFile } from "./swagger.js";
import swaggerUi from "swagger-ui-express";
import userRoutes from './routes/userRoutes.js'
import jobsRoutes from './routes/jobsRoutes.js'
import adminRoutes from './routes/adminRoutes.js'
dotenv.config()
  
  const app = express()

  app.use(express.json())
  app.use(cors(
    {
    origin:'http://localhost:3000'
  }
))


  app.use('/api/auth',userRoutes)
  app.use('/api/jobs',jobsRoutes)
  app.use('/api/admin',adminRoutes)
  app.use('/api/docs',swaggerUi.serve , swaggerUi.setup(swaggerFile))
  export default app
