import express from 'express';

import {
    applyForJob,
    getMyApplications,
    getJobApplicants,
    getCompanyApplications,
    getApplicationById,
    updateApplicationStatus,
    withdrawApplication
} from '../controllers/applicationController.js';

import { authMiddleware } from '../middleware/authMiddleware.js';
import { roleMiddleware } from '../middleware/roleMiddleware.js';

const router = express.Router();

// Jobseeker routes
router.post(
    '/:jobId',
    authMiddleware,
    roleMiddleware('jobseeker'),
    applyForJob
);

router.get(
    '/my-applications',
    authMiddleware,
    roleMiddleware('jobseeker'),
    getMyApplications
);

router.delete(
    '/:id',
    authMiddleware,
    roleMiddleware('jobseeker'),
    withdrawApplication
);

// Company routes
router.get(
    '/company',
    authMiddleware,
    roleMiddleware('company'),
    getCompanyApplications
);

router.get(
    '/job/:jobId',
    authMiddleware,
    roleMiddleware('company'),
    getJobApplicants
);

router.put(
    '/:id/status',
    authMiddleware,
    roleMiddleware('company'),
    updateApplicationStatus
);

// Shared route: jobseeker or owning company
router.get(
    '/:id',
    authMiddleware,
    getApplicationById
);

export default router;