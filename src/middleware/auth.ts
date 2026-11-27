import type { NextFunction, Request, Response } from "express";
import jwt, { type JwtPayload } from 'jsonwebtoken';
import config from "../config/index.js";
import { pool } from "../db/index.js";
import type { Role } from "../types/index.js";

const auth = (...role: Role[]) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        try {


            const token = req.headers.authorization
            if (!token) {
                return res.status(401).json({
                    success: false,
                    message: "user is not authorized",

                })
            }
            const decode = jwt.verify(token as string, config.jwt_screet) as JwtPayload

            const result = await pool.query(`
                SELECT * FROM users WHERE email=$1
                `, [decode.email])

            if (result.rowCount === 0) {
                return res.status(404).json({
                    success: true,
                    message: "User is not valid"
                })
            }
            if (!result.rows[0].is_active) {
                return res.status(403).json({
                    success: true,
                    message: "unauthorized access!!!"
                })
            }

            if (role.length && !role.includes(result.rows[0].role)) {
                return res.status(401).json({
                    success: false,
                    message: "user is not authorized",
                })
            }
            req.user = decode

            next();

        } catch (error) {
            next(error)
        }
    }


}
export default auth;