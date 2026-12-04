
import express from 'express';

import {
    createProfile,
    getMyProfile,
    updateMyProfile,
    getJobSeekers,
    getJobSeeker,
    deleteMyProfile
} from '../controllers/jobSeekerController.js';

import { authMiddleware } from '../middleware/authMiddleware.js';
import { roleMiddleware } from '../middleware/roleMiddleware.js';

const router = express.Router();

// Job seeker routes
router.post(
    '/',
    authMiddleware,
    roleMiddleware('jobseeker'),
    createProfile
);

router.get(
    '/me',
    authMiddleware,
    roleMiddleware('jobseeker'),
    getMyProfile
);

router.put(
    '/me',
    authMiddleware,
    roleMiddleware('jobseeker'),
    updateMyProfile
);

// Company routes for discovering candidates
router.get(
    '/',
    authMiddleware,
    roleMiddleware('company'),
    getJobSeekers
);

router.get(
    '/:id',
    authMiddleware,
    roleMiddleware('company'),
    getJobSeeker
);

router.delete(
    '/me',
    authMiddleware,
    roleMiddleware('jobseeker'),
    deleteMyProfile
);

export default router;
