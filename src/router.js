import { Router } from "express";
import { addUser, deleteUser, fetchUser, update } from "./controller/CRUD.js";
import { createPost, DeletePost, fetchPost, updatePost } from "./controller/posts_CRUD.js";

const router = Router();

router.post(`/create`, addUser);

// fetch user
router.get(`/fetch`, fetchUser);

// update user 
router.patch(`/update`, update);

// delete user
router.get(`/delete`, deleteUser);

// POST
// create post
router.post(`/create_post`, createPost);

// delete post
router.get(`/delete_post`, DeletePost);

// fetch/Read posts
router.get(`/fetch_post`, fetchPost);

// Update Post
router.patch(`/update_post`, updatePost);

export {router}