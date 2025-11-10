import express from "express";
import { getUsers, getUserById, createUser, updateUser, deleteUser } from "../controllers/user.js";
import auth from "../middleware/auth.js";


const router = express.Router();

router.get("/", auth, getUsers);
router.get("/:id", auth, getUserById);
router.post("/", auth, createUser);
router.put("/:id", auth, updateUser);
router.delete("/:id", auth, deleteUser);

export default router;