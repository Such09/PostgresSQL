import { prisma } from "../config/prismaConnection.js"

// add a new user
export const addUser = async (req, res) => {
    try {
        const { name, email, password } = req.body

        const result = await prisma.user.create({
            data: {
                name,
                email,
                password
            }
        });

        return res.status(200).json({
            message: "user add/create successfully",
        });
    } catch (error) {
        return res.status(500).json({
            message: "something went wrong.",
            data: error.message
        });
    }
}

// view user
export const fetchUser = async(req, res) => {
    try {
        const result = await prisma.user.findMany()

        return res.status(200).json({
            message: "data fetch successfully.",
            data: result
        });
    } catch (error) {
        return res.status(500).json({
            message: "something went wrong.",
            data: error.message
        });
    }
}

// update user
export const update = async(req, res) => {
    try {
        const { id, name } = req.body

        const result = await prisma.user.update({
            where: { id: Number(id)},
            data: { name: name }
        });

        return res.status(200).json({
            message: "update successfully."
        });
    } catch (error) {
        return res.status(500).json({
            message: "something went wrong.",
            data: error.message
        });
    }
}

// delete user
export const deleteUser = async(req, res) => {
    try {
        const { id, name } = req.body

        const result = await prisma.user.update({
            where: { id: Number(id)},
            data: { name: name }
        });

        return res.status(200).json({
            message: "update successfully."
        });
    } catch (error) {
        return res.status(500).json({
            message: "something went wrong.",
            data: error.message
        });
    }
}