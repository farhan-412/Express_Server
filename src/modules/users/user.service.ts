import { pool } from "../../db/index.js";
import type { IUser } from "./user.interface.js";
import bcrypt from "bcryptjs"

const createUserIntoDB = async (payload: IUser) => {

    const { name, email, password, age, role } = payload;

    const hashPassword = await bcrypt.hash(password, 10)

    const result = await pool.query(`
    INSERT INTO users (name, email, password, age, role) 
    VALUES($1, $2, $3, $4, COALESCE($5))
    RETURNING *
    `,
        [name, email, hashPassword, age, role],
    );

    delete result.rows[0].password;
    
    return result;
}

const allUserFromDB = async () => {
    const result = await pool.query(`
      SELECT * FROM users
      `)
    return result;
}

const getSingleUserFromDB = async (id: string) => {
    const result = await pool.query(
        `
      SELECT *FROM users
      WHERE id=$1
      `,
        [id],);

    return result
}

const updateUserFromDB = async (payload: any, id: string) => {
    const { name, age, password, is_ACTIVE } = payload;
    const result = await pool.query(`
      UPDATE users
      SET
      name = COALESCE($1, name),
      age = COALESCE($2, age),
      password = COALESCE($3, password),
      is_ACTIVE = COALESCE($4, is_ACTIVE),
      updated_at = NOW()
      WHERE id = $5 RETURNING *
      `, [name ?? null, age ?? null, password ?? null, is_ACTIVE ?? null, id])
    return result;
}

const deleteUserFromDB = async (id: string) => {
    const result = await pool.query(`
      DELETE FROM users WHERE id = $1
      `, [id]);

    return result;
}

export const userService = {
    createUserIntoDB,
    allUserFromDB,
    getSingleUserFromDB,
    updateUserFromDB,
    deleteUserFromDB
}