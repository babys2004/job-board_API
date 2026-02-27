import Router from "express"
import { verifyToken } from "../middleware/jwt.js";
import { roleMiddleware } from "../middleware/roleMiddleware.js";
import { deleteJobs, getEmployer, getJobs , getSeeker, deleteEmployer , deleteSeeker , newAdmin } from "../controller/adminController.js";
const router = Router()
router.post('/register',newAdmin)
router.get('/jobs',verifyToken,roleMiddleware('admin'),getJobs)
router.delete('/jobs/:id',verifyToken,roleMiddleware('admin'),deleteJobs)
router.get('/employers',verifyToken,roleMiddleware('admin'),getEmployer)
router.delete('/employers/:id',verifyToken,roleMiddleware('admin'),deleteEmployer)
router.get('/seekers',verifyToken,roleMiddleware('admin'),getSeeker)
router.delete('/seekers/:id',verifyToken,roleMiddleware('admin'),deleteSeeker)

export default router

/**
 * @swagger
 * /api/admin/register:
 *  post:
 *    summary: register
 *    security:
 *      - bearerAuth: []
 *    requestBody:
 *      required: true
 *      content:
 *        application/json:
 *          schema:
 *            type: object
 *            properties:
 *              username:
 *                type: string
 *                required: true
 *              password:
 *                type: string
 *                required: true
 *              phonenumber:
 *                type: string
 *                required: true
 *    responses:
 *      '200':
 *        description: register succesfully!
 * 
 * /api/admin/jobs:
 *  get: 
 *    summary: Ähli işleriň sanawyny getirýär 
 *    parameters: 
 *      - in: query 
 *        name: category 
 *        schema: 
 *          type: string   
 *      - in: query 
 *        name: name
 *        schema: 
 *          type: string  
 *      - in: query
 *        name: welayat 
 *        schema:   
 *         type: string
 *      - in: query
 *        name: saher
 *        schema: 
 *          type: string 
 *      - in: query
 *        name: min
 *        schema: 
 *          type: number
 *      - in: query 
 *        name: max 
 *        schema: 
 *          type: number
 *      - in: query
 *        name: salary 
 *        schema:
 *          type: string
 *      - in: query
 *        name: sort
 *        schema: 
 *          type: string
 *      - in: query 
 *        name: order 
 *        schema: 
 *          type: string
 *    responses: 
 *      "200": 
 *        description: Ähli işleriň sanawy 
 *
 * /api/admin/jobs/{id}:
 *  delete: 
 *     summary: Işi pozmak 
 *     parameters: 
 *       - name: id 
 *         in: path 
 *         required: true 
 *     responses: 
 *       "200": 
 *         description: Üstünlikli pozuldy 
 * 
 * /api/admin/employers/{id}:
 *  delete: 
 *     summary: Iş berijini pozmak 
 *     parameters: 
 *       - name: id 
 *         in: path 
 *         required: true 
 *     responses: 
 *       "200": 
 *         description: Üstünlikli pozuldy 
 * 
 * /api/admin/seekers/{id}:
 *  delete: 
 *     summary: Iş gozleyani pozmak
 *     parameters: 
 *       - name: id 
 *         in: path 
 *         required: true 
 *     responses: 
 *       "200": 
 *         description: Üstünlikli pozuldy 
 * 
 * /api/admin/employers:
 *  get: 
 *     summary: Iş berijilerin sanawy
 *     responses: 
 *       "200": 
 *         description: hemme is paylayanlar
 * 
 * /api/admin/seekers:
 *  get: 
 *     summary: Iş gozleyanlerin sanawy
 *     responses: 
 *       "200": 
 *         description: hemme is gozleyanler
 */