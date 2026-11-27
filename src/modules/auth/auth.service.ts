import bcrypt from "bcryptjs";
import { pool } from "../../db/index.js";
import jwt from "jsonwebtoken";
import config from "../../config/index.js";

const loginUserIntoDB = async (paylode: { email: string, password: string }) => {

    const { email, password } = paylode
    const result = await pool.query(`
        SELECT * FROM users WHERE email=$1
        `, [email])


    if (result.rowCount === 0) {
        throw new Error("Invalid Email")
    }

    const matchPassword = await bcrypt.compare(password, result.rows[0].password)

    if (!matchPassword) {
        throw new Error("Invalid password")
    }

    if (!result.rows[0].is_active) {
        throw new Error("Access denied!!!")
    }

    const jwtPayload = {
        id: result.rows[0].id,
        name: result.rows[0].name,
        email: result.rows[0].email,
        role: result.rows[0].role
    }

    const accessToken = jwt.sign(jwtPayload, config.jwt_screet, { expiresIn: "1d" })

    delete result.rows[0].password;

    return { accessToken, user: result.rows[0] };
}

export const authService = {
    loginUserIntoDB,

}