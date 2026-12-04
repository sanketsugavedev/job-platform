
import mongoose from 'mongoose';
import Job from '../models/Job.js';
import Company from '../models/Company.js';

// CREATE JOB
export const createJob = async (req, res) => {
    try {
        const company = await Company.findOne({
            owner: req.user.id
        });

        if (!company) {
            return res.status(404).json({
                message: 'Company profile not found'
            });
        }

        const {
            title,
            description,
            responsibilities,
            requirements,
            location,
            jobType,
            experienceLevel,
            salaryMin,
            salaryMax,
            skills,
            deadline
        } = req.body;

        const job = await Job.create({
            company: company._id,
            title,
            description,
            responsibilities,
            requirements,
            location,
            jobType,
            experienceLevel,
            salaryMin,
            salaryMax,
            skills,
            deadline: deadline || null
        });

        return res.status(201).json({
            message: 'Job created successfully',
            job
        });

    } catch (error) {
        return res.status(500).json({
            message: 'Failed to create job',
            error: error.message
        });
    }
};


// GET ALL ACTIVE JOBS
export const getJobs = async (req, res) => {
    try {
        const {
            search,
            location,
            jobType,
            experienceLevel,
            skills,
            page = 1,
            limit = 10
        } = req.query;

        const filter = {
            status: 'active',
            $or: [
                { deadline: null },
                { deadline: { $gte: new Date() } }
            ]
        };

        if (search) {
            filter.$and = [
                {
                    $or: [
                        { title: { $regex: search, $options: 'i' } },
                        { description: { $regex: search, $options: 'i' } },
                        { skills: { $regex: search, $options: 'i' } }
                    ]
                }
            ];
        }

        if (location) {
            filter.location = {
                $regex: location,
                $options: 'i'
            };
        }

        if (jobType) {
            filter.jobType = jobType;
        }

        if (experienceLevel) {
            filter.experienceLevel = experienceLevel;
        }

        if (skills) {
            filter.skills = {
                $in: skills.split(',').map(skill => new RegExp(skill.trim(), 'i'))
            };
        }

        const currentPage = Math.max(1, Number(page));
        const perPage = Math.min(50, Math.max(1, Number(limit)));

        const jobs = await Job.find(filter)
            .populate('company', 'companyName logo industry location')
            .sort({ createdAt: -1 })
            .skip((currentPage - 1) * perPage)
            .limit(perPage);

        const totalJobs = await Job.countDocuments(filter);

        return res.status(200).json({
            jobs,
            currentPage,
            totalPages: Math.ceil(totalJobs / perPage),
            totalJobs
        });

    } catch (error) {
        return res.status(500).json({
            message: 'Failed to fetch jobs',
            error: error.message
        });
    }
};


// GET SINGLE JOB
export const getJob = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: 'Invalid job ID'
            });
        }

        const job = await Job.findById(id)
            .populate('company', 'companyName logo description website industry location companySize');

        if (!job) {
            return res.status(404).json({
                message: 'Job not found'
            });
        }

        return res.status(200).json({ job });

    } catch (error) {
        return res.status(500).json({
            message: 'Failed to fetch job',
            error: error.message
        });
    }
};


// GET JOBS POSTED BY LOGGED-IN COMPANY
export const getMyJobs = async (req, res) => {
    try {
        const company = await Company.findOne({
            owner: req.user.id
        });

        if (!company) {
            return res.status(404).json({
                message: 'Company profile not found'
            });
        }

        const jobs = await Job.find({
            company: company._id
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            jobs,
            totalJobs: jobs.length
        });

    } catch (error) {
        return res.status(500).json({
            message: 'Failed to fetch your jobs',
            error: error.message
        });
    }
};


// UPDATE JOB
export const updateJob = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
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

        const allowedFields = [
            'title',
            'description',
            'responsibilities',
            'requirements',
            'location',
            'jobType',
            'experienceLevel',
            'salaryMin',
            'salaryMax',
            'skills',
            'deadline',
            'status'
        ];

        const updates = {};

        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        });

        if (updates.deadline === '') {
            updates.deadline = null;
        }

        const job = await Job.findOneAndUpdate(
            {
                _id: id,
                company: company._id
            },
            { $set: updates },
            {
                new: true,
                runValidators: true
            }
        );

        if (!job) {
            return res.status(404).json({
                message: 'Job not found or you do not own this job'
            });
        }

        return res.status(200).json({
            message: 'Job updated successfully',
            job
        });

    } catch (error) {
        return res.status(500).json({
            message: 'Failed to update job',
            error: error.message
        });
    }
};


// DELETE JOB
export const deleteJob = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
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

        const job = await Job.findOneAndDelete({
            _id: id,
            company: company._id
        });

        if (!job) {
            return res.status(404).json({
                message: 'Job not found or you do not own this job'
            });
        }

        return res.status(200).json({
            message: 'Job deleted successfully'
        });

    } catch (error) {
        return res.status(500).json({
            message: 'Failed to delete job',
            error: error.message
        });
    }
};
