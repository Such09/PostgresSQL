import { Router } from "express";
import { addUser, deleteUser, fetchUser, update } from "./controller/CRUD.js";

const router = Router();

router.post(`/create`, addUser);

// fetch user
router.get(`/fetch`, fetchUser);

// update user 
router.patch(`/update`, update);

// delete user
router.get(`/delete`, deleteUser);

export {router}