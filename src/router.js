import { Router } from "express";
import { addUser, fetchUser, update } from "./controller/CRUD.js";

const router = Router();

router.post(`/create`, addUser);

// fetch user
router.get(`/fetch`, fetchUser);

// update user 
router.patch(`/update`, update);

export {router}