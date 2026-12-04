
import express from 'express';

import {
    createJob,
    getJobs,
    getJob,
    getMyJobs,
    updateJob,
    deleteJob
} from '../controllers/jobController.js';

import { authMiddleware } from '../middleware/authMiddleware.js';
import { roleMiddleware } from '../middleware/roleMiddleware.js';

const router = express.Router();

// PUBLIC ROUTES
router.get('/', getJobs);
router.get(
    '/my-jobs',
    authMiddleware,
    roleMiddleware('company'),
    getMyJobs
);

router.get('/:id', getJob);

// COMPANY ROUTES
router.post(
    '/',
    authMiddleware,
    roleMiddleware('company'),
    createJob
);


router.put(
    '/:id',
    authMiddleware,
    roleMiddleware('company'),
    updateJob
);

router.delete(
    '/:id',
    authMiddleware,
    roleMiddleware('company'),
    deleteJob
);

export default router;
