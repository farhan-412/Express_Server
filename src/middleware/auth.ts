import type { NextFunction, Request, Response } from "express";
import jwt, { type JwtPayload } from 'jsonwebtoken';
import config from "../config/index.js";
import { pool } from "../db/index.js";

const auth = async (req: Request, res: Response, next: NextFunction) => {

    const token = req.headers.authorization
    if (!token) {
        res.status(401).json({
            success: false,
            message: "user is not authorized",

        })
    }

    const decode = jwt.verify(token as string, config.jwt_screet) as JwtPayload

    const result = await pool.query(`
        SELECT * FROM users WHERE email=$1
        `, [decode.email])

        if(result.rowCount === 0){
            res.status(404).json({
                success : true,
                message: "User is not valid"
            })
        }
        if(!result.rows[0].is_active){
            res.status(403).json({
                success : true,
                message: "unauthorized access!!!"
            })
        }
        req.user = decode

        console.log(req)

    next();
}

export default auth;