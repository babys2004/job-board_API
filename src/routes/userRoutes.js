import { Router } from "express";
import {register , login} from '../controller/userController.js'
const router = Router();

router.post('/register/',register)
router.post('/login/',login)

export default router


/**
 * @swagger
 * /api/auth/register:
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
 *              welayat:
 *                type: string
 *                required: true
 *              saher:
 *                type: string
 *                required: true
 *              birthday:
 *                type: date
 *                required: true
 *              role:
 *                type: string
 *                required: true
 *    responses:
 *      "200":
 *        description: register succesfully!
 * 
 * /api/auth/login:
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
 *              role:
 *                type: string
 *                required: true
 *    responses:
 *      "200":
 *        description: login succesfully
 * 
 */