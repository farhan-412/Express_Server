import type { Request, Response } from "express";
import { userService } from "./user.service.js";

const createUser = async (req: Request, res: Response) => {

    try {
        const result = await userService.createUserIntoDB(req.body)
        res.status(201).json({
            success: true,
            message: "User created!!",
            data: result.rows[0]
        })
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message,
            data: error
        })
    }
}

const allUsers = async (req: Request, res: Response) => {
    console.log(req.body)

     try {
        const result = await userService.allUserFromDB()
        res.status(200).json({
            success: true,
            message: "Users retrived successfully",
            data: result.rows
        })
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message,
            data: error
        })
    }
}

const singleUser = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        const result = await userService.getSingleUserFromDB(id as string)
        if (result.rowCount === 0) {
            res.status(404).json({
                success: false,
                message: "User is not find",

            })
        }
        res.status(200).json({
            success: true,
            message: "Single user info",
            data: result.rows[0]
        })

    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message,
            data: error
        })
    }
}

const updateUser = async (req: Request, res: Response) => {

    try {
        const { id } = req.params;
        const result = await userService.updateUserFromDB(req.body, id as string)

        if (result.rowCount === 0) {
            res.status(404).json({
                success: false,
                message: "User is not find",
            })
        }
        res.status(200).json({
            success: true,
            message: "User is updated successfully!!",
            data: result.rows[0]
        })
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message,
            data: error
        })
    }
}

const deleteuser = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const result = await userService.deleteUserFromDB(id as string)
        if (result.rowCount === 0) {
            res.status(404).json({
                success: false,
                message: "User is not find",
            })
        }
        res.status(200).json({
            success: true,
            message: "User is deleted successfully",
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message,
            data: error
        })
    }
}

export const userController = {
    createUser,
    allUsers,
    singleUser,
    updateUser,
    deleteuser
}