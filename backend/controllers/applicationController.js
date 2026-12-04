
import mongoose from 'mongoose';

import Application from '../models/Application.js';
import Job from '../models/Job.js';
import Company from '../models/Company.js';
import JobSeekerProfile from '../models/JobSeeker.js';
import User from '../models/User.js';

// Jobseeker applies for a job
export const applyForJob = async (req, res) => {
    try {
        const { jobId } = req.params;

        if (!mongoose.Types.ObjectId.isValid(jobId)) {
            return res.status(400).json({
                message: 'Invalid job ID'
            });
        }

        const job = await Job.findById(jobId);

        if (!job) {
            return res.status(404).json({
                message: 'Job not found'
            });
        }

        if (job.status !== 'active') {
            return res.status(400).json({
                message: 'This job is no longer accepting applications'
            });
        }

        if (job.deadline && new Date(job.deadline) < new Date()) {
            return res.status(400).json({
                message: 'The application deadline has passed'
            });
        }

        const profile = await JobSeekerProfile.findOne({
            owner: req.user.id
        });

        if (!profile) {
            return res.status(404).json({
                message: 'Please create your jobseeker profile before applying'
            });
        }

        const existingApplication = await Application.findOne({
            job: jobId,
            applicant: req.user.id
        });

        if (existingApplication) {
            return res.status(409).json({
                message: 'You have already applied for this job'
            });
        }

        const user = await User.findById(req.user.id).select(
            'email username phone'
        );

        if (!user) {
            return res.status(404).json({
                message: 'User account not found'
            });
        }

        const application = await Application.create({
            job: job._id,
            company: job.company,
            applicant: user._id,
            jobSeekerProfile: profile._id,

            applicantDetails: {
                fullName: profile.fullName,
                email: user.email,
                phone: profile.phone || user.phone || '',
                location: profile.location,
                headline: profile.headline,
                summary: profile.summary,
                skills: profile.skills,
                experienceLevel: profile.experienceLevel,
                yearsOfExperience: profile.yearsOfExperience,
                education: profile.education,
                resumeUrl: profile.resumeUrl
            }
        });

        res.status(201).json({
            message: 'Application submitted successfully',
            application
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: 'You have already applied for this job'
            });
        }

        res.status(500).json({
            message: error.message
        });
    }
};


// Jobseeker gets all their applications
export const getMyApplications = async (req, res) => {
    try {
        const applications = await Application.find({
            applicant: req.user.id
        })
            .populate({
                path: 'job',
                select: 'title location jobType experienceLevel salaryMin salaryMax status'
            })
            .populate({
                path: 'company',
                select: 'companyName logo location website'
            })
            .sort({ createdAt: -1 });

        res.status(200).json({
            count: applications.length,
            applications
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// Company gets applicants for one of its jobs
export const getJobApplicants = async (req, res) => {
    try {
        const { jobId } = req.params;

        if (!mongoose.Types.ObjectId.isValid(jobId)) {
            return res.status(400).json({
                message: 'Invalid job ID'
            });
        }

        const company = await Company.findOne({
            owner: req.user.id
        });

        if (!company) {
            return res.status(404).json({
                message: 'Company profile not found'
            });
        }

        const job = await Job.findOne({
            _id: jobId,
            company: company._id
        });

        if (!job) {
            return res.status(404).json({
                message: 'Job not found or you are not authorized to view it'
            });
        }

        const applications = await Application.find({
            job: job._id,
            company: company._id
        })
            .populate('applicant', 'username email')
            .populate('jobSeekerProfile')
            .sort({ createdAt: -1 });

        res.status(200).json({
            job,
            count: applications.length,
            applications
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// Company gets applicants across all its jobs
export const getCompanyApplications = async (req, res) => {
    try {
        const company = await Company.findOne({
            owner: req.user.id
        });

        if (!company) {
            return res.status(404).json({
                message: 'Company profile not found'
            });
        }

        const applications = await Application.find({
            company: company._id
        })
            .populate({
                path: 'job',
                select: 'title location jobType status'
            })
            .populate('applicant', 'username email')
            .sort({ createdAt: -1 });

        res.status(200).json({
            count: applications.length,
            applications
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// Get one application (jobseeker or owning company only)
export const getApplicationById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: 'Invalid application ID'
            });
        }

        const application = await Application.findById(id)
            .populate('job')
            .populate('company')
            .populate('applicant', 'username email')
            .populate('jobSeekerProfile');

        if (!application) {
            return res.status(404).json({
                message: 'Application not found'
            });
        }

        const isApplicant =
            application.applicant?._id.toString() === req.user.id;

        let isCompanyOwner = false;

        if (req.user.role === 'company') {
            const company = await Company.findOne({
                owner: req.user.id
            });

            isCompanyOwner =
                company &&
                application.company?._id.toString() === company._id.toString();
        }

        if (!isApplicant && !isCompanyOwner) {
            return res.status(403).json({
                message: 'You are not authorized to view this application'
            });
        }

        res.status(200).json({
            application
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// Company updates application status
export const updateApplicationStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const allowedStatuses = [
            'Applied',
            'Reviewing',
            'Shortlisted',
            'Interview',
            'Rejected',
            'Hired'
        ];

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: 'Invalid application ID'
            });
        }

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                message: 'Invalid application status'
            });
        }

        const company = await Company.findOne({
            owner: req.user.id
        });

        if (!company) {
            return res.status(404).json({
                message: 'Company profile not found'
            });
        }

        const application = await Application.findOne({
            _id: id,
            company: company._id
        });

        if (!application) {
            return res.status(404).json({
                message: 'Application not found or you are not authorized to update it'
            });
        }

        if (application.status === 'Withdrawn') {
            return res.status(400).json({
                message: 'A withdrawn application cannot be updated'
            });
        }

        application.status = status;
        await application.save();

        res.status(200).json({
            message: 'Application status updated successfully',
            application
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// Jobseeker withdraws their application
export const withdrawApplication = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: 'Invalid application ID'
            });
        }

        const application = await Application.findOne({
            _id: id,
            applicant: req.user.id
        });

        if (!application) {
            return res.status(404).json({
                message: 'Application not found'
            });
        }

        if (['Hired', 'Rejected', 'Withdrawn'].includes(application.status)) {
            return res.status(400).json({
                message: 'This application can no longer be withdrawn'
            });
        }

        application.status = 'Withdrawn';
        await application.save();

        res.status(200).json({
            message: 'Application withdrawn successfully',
            application
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
