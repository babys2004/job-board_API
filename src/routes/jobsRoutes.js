import { Router } from "express";
import { deleteJobs, getJobs, newJobs, updateJobs , apply  ,getOwnJobs , getCategory } from "../controller/jobsController.js";
import { verifyToken } from "../middleware/jwt.js";
import { roleMiddleware } from "../middleware/roleMiddleware.js";

const router = Router()

router.get('/',getJobs)
router.get('/category',getCategory)
router.post('/',verifyToken,roleMiddleware('employer'),newJobs)
router.put('/:id',verifyToken,roleMiddleware('employer'),updateJobs)
router.delete('/:id',verifyToken,roleMiddleware('employer'),deleteJobs)
router.post('/:id/apply',verifyToken,roleMiddleware('seeker'),apply)
router.get('/myjobs',verifyToken,roleMiddleware('employer'),getOwnJobs)

export default router

/**
* @swagger
* /api/jobs/category:
*   get: 
*     summary: Ähli kategoriýalary getirýär  
*     security:
*       - bearerAuth: []
*     responses: 
*       "200": 
*         description: Kategoriýalaryň sanawy
*     content: 
*       application/json: 
*         schema: 
*           type: array 
*           
* /api/jobs: 
*   get: 
*     summary: Ähli işleriň sanawyny getirýär 
*     security:
*       - bearerAuth: []
*     parameters: 
*       - in: query 
*         name: category 
*         schema: 
*           type: string  
*       - in: query 
*         name: name
*         schema: 
*           type: string  
*       - in: query
*         name: welayat 
*         schema:  
*          type: string
*       - in: query
*         name: saher
*         schema: 
*           type: string 
*       - in: query
*         name: min
*         schema: 
*           type: number
*       - in: query 
*         name: max 
*         schema: 
*           type: number
*       - in: query
*         name: salary 
*         schema:
*           type: string
*       - in: query
*         name: sort
*         schema: 
*           type: string
*       - in: query 
*         name: order 
*         schema: 
*           type: string
*     responses: 
*       "200": 
*         description: Ähli işleriň sanawy 
*   
*   post: 
*     summary: Täze iş (wakansiýa) goşmak 
*     requestBody: 
*       required: true 
*       content: 
*         application/json: 
*           schema: 
*             type: object 
*             properties: 
*               name:  
*                 type: string
*               welayat:  
*                 type: string
*               saher:  
*                 type: string
*               category:  
*                 type: string
*               salary_price:  
*                 type: number
*               salary:  
*                 type: string
*               describe:
*                 type: string  
*     responses: 
*       "200": 
*         description: Täze iş üstünlikli döredildi Üstünlikli täzelendi
*
* /api/jobs/{id}: 
*   put: 
*     summary: Bar bolan işi üýtgetmek 
*     parameters: 
*       - name: id
*         in: path
*         required: true
*         schema:  
*           type: integer  
*     requestBody:
*       content: 
*         application/json: 
*           schema: 
*             type: object 
*             properties: 
*               name: 
*                 type: string
*               welayat: 
*                 type: string
*               saher: 
*                 type: string
*               category: 
*                 type: string 
*               salary_price: 
*                 type: number
*               salary: 
*                 type: string
*               describe: 
*                 type: string
*     responses: 
*       "200": 
*         description: Üstünlikli täzelendi
*
*   delete: 
*     summary: Işi pozmak 
*     parameters: 
*       - name: id 
*         in: path 
*         required: true 
*     responses: 
*       "200": 
*         description: Üstünlikli pozuldy
*
* /api/jobs/{id}/apply: 
*   post: 
*     summary: Işe arza (apply) goşmak
*     parameters: 
*       - name: id 
*         in: path 
*         required: true  
*     responses: 
*       "200": 
*         description: Arza üstünlikli goşuldy
*
* /api/jobs/myjobs:
*   get: 
*     summary: Ulanyjynyň öz goşan işlerini görkezýär 
*     parameters:
*       - in: query
*         name: minAge 
*         schema:  
*           type: number  
*       - in: query 
*         name: maxAge 
*         schema: 
*           type: number 
*     responses: 
*       "200": 
*         description: Ulanyjynyň goşan işleri we gelen arzalar 
*/