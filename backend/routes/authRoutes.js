
import express from 'express';

import {
    createUser,
    loginUser,
    logoutUser,
    getCurrentUser,
    getUser
} from '../controllers/authController.js';

import { authMiddleware } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/register', createUser);
router.post('/login', loginUser);
router.post('/logout', logoutUser);

router.get('/me', authMiddleware, getCurrentUser);
router.get('/:id', getUser);

export default router;
