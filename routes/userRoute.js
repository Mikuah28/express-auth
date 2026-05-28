import express from 'express';
import { createUser, deleteUser, getUsers, updateUser } from '../controllers/userController.js';

const userRouter = express.Router();

userRouter.get('/', getUsers);
userRouter.post("/create", createUser); 
userRouter.put("/:id", updateUser);
userRouter.delete("/:id", deleteUser); 

export default userRouter;