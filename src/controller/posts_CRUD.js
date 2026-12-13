import { prisma } from "../config/prismaConnection.js";


// Create a Post
export const createPost = async (req, res) => {
    try {
        const { data, userId } = req.body

        // find user with userId
        const user = await prisma.user.findFirst({
            where: {
                id: Number(userId)
            }
        });

        // user is not found then return
        if (!user) {
            return res.status(404).json({
                message: "userId is not correct, not found any user."
            })
        }

        // create post
        const post = await prisma.post.create({
            data: {
                data: data,

                author: {       //automatically insert posts relation
                    connect: {
                        id: Number(userId)
                    }
                }
            }
        });

        return res.status(200).json({
            message: "post create successfully"
        });
    } catch (error) {
        return res.status(500).json({
            message: "somthing went wrong",
            error: error.message
        });
    }
}

// Delete a Post
export const DeletePost = async (req, res) => {
    try {
        const { postId } = req.body

        await prisma.post.delete({
            where: {
                id: Number(postId)
            }
        });

        return res.status(200).json({
            message: "post delete successfully"
        });
    } catch (error) {
        return res.status(500).json({
            message: "somthing went wrong",
            error: error.message
        });
    }
}

// Read Posts
export const fetchPost = async (req, res) => {
    try {
        const posts = await prisma.post.findMany()

        if (!posts) {
            return res.status(400).json({
                message: "posts is not fetch properly"
            });
        }

        return res.status(200).json({
            message: "fetch data successfully",
            data: posts
        });
    } catch (error) {
        return res.status(500).json({
            message: "somthing went wrong",
            error: error.message
        });
    }
}

// Update Post
export const updatePost = async (req, res) => {
    try {
        const { postId, info } = req.body

        const post = await prisma.post.update({
            where: {
                id: Number(postId)
            },
            data: {
                data: info
            }
        });

        return res.status(200).json({
            message: "post update successully."
        });
    } catch (error) {
        return res.status(500).json({
            message: "somthing went wrong",
            error: error.message
        });
    }
}