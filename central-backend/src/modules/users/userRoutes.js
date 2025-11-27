import { Router } from 'express';
import usersController from './userControllers.js';
import { authMiddleware } from '../../middlewares/authMiddleware.js';

const userRouter = Router();

userRouter.get('/me', authMiddleware, usersController.getProfile);

export default userRouter;

