
import express from 'express';

import {
    createCompany,
    getMyCompany,
    updateCompany,
    deleteCompany,
    getCompany
} from '../controllers/companyController.js';

import { authMiddleware } from '../middleware/authMiddleware.js';
import { roleMiddleware } from '../middleware/roleMiddleware.js';

const router = express.Router();

// Protected company routes
router.post(
    '/',
    authMiddleware,
    roleMiddleware('company'),
    createCompany
);

router.get(
    '/me',
    authMiddleware,
    roleMiddleware('company'),
    getMyCompany
);

router.put(
    '/me',
    authMiddleware,
    roleMiddleware('company'),
    updateCompany
);

router.delete(
    '/me',
    authMiddleware,
    roleMiddleware('company'),
    deleteCompany
);

// Public route
router.get('/:id', getCompany);

export default router;
