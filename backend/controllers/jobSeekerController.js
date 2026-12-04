
import mongoose from 'mongoose';
import JobSeekerProfile from '../models/JobSeeker.js';
import User from '../models/User.js';

// CREATE JOB SEEKER PROFILE
export const createProfile = async (req, res) => {
    try {
        const existingProfile = await JobSeekerProfile.findOne({
            owner: req.user.id
        });

        if (existingProfile) {
            return res.status(409).json({
                message: 'Job seeker profile already exists'
            });
        }

        const {
            fullName,
            phone,
            location,
            headline,
            summary,
            skills,
            experienceLevel,
            yearsOfExperience,
            education
        } = req.body;

        const profile = await JobSeekerProfile.create({
            owner: req.user.id,
            fullName,
            phone,
            location,
            headline,
            summary,
            skills: Array.isArray(skills)
                ? skills.map(skill => skill.trim()).filter(Boolean)
                : [],
            experienceLevel,
            yearsOfExperience,
            education
        });

        return res.status(201).json({
            message: 'Job seeker profile created successfully',
            profile
        });

    } catch (error) {
        return res.status(500).json({
            message: 'Failed to create job seeker profile',
            error: error.message
        });
    }
};


// GET LOGGED-IN JOB SEEKER PROFILE
export const getMyProfile = async (req, res) => {
    try {
        const profile = await JobSeekerProfile.findOne({
            owner: req.user.id
        }).populate('owner', 'username email');

        if (!profile) {
            return res.status(404).json({
                message: 'Job seeker profile not found'
            });
        }

        return res.status(200).json({ profile });

    } catch (error) {
        return res.status(500).json({
            message: 'Failed to fetch profile',
            error: error.message
        });
    }
};


// UPDATE LOGGED-IN JOB SEEKER PROFILE
export const updateMyProfile = async (req, res) => {
    try {
        const allowedFields = [
            'fullName',
            'phone',
            'location',
            'headline',
            'summary',
            'skills',
            'experienceLevel',
            'yearsOfExperience',
            'education',
            'isDiscoverable'
        ];

        const updates = {};

        allowedFields.forEach(field => {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        });

        if (updates.skills !== undefined) {
            if (!Array.isArray(updates.skills)) {
                return res.status(400).json({
                    message: 'Skills must be an array'
                });
            }

            updates.skills = updates.skills
                .map(skill => skill.trim())
                .filter(Boolean);
        }

        const profile = await JobSeekerProfile.findOneAndUpdate(
            { owner: req.user.id },
            { $set: updates },
            {
                new: true,
                runValidators: true
            }
        );

        if (!profile) {
            return res.status(404).json({
                message: 'Job seeker profile not found'
            });
        }

        return res.status(200).json({
            message: 'Profile updated successfully',
            profile
        });

    } catch (error) {
        return res.status(500).json({
            message: 'Failed to update profile',
            error: error.message
        });
    }
};


// GET ALL DISCOVERABLE JOB SEEKERS (COMPANY ONLY)
export const getJobSeekers = async (req, res) => {
    try {
        const profiles = await JobSeekerProfile.find({
            isDiscoverable: true
        })
            .populate('owner', 'username')
            .sort({ createdAt: -1 });

        return res.status(200).json({
            count: profiles.length,
            profiles
        });

    } catch (error) {
        return res.status(500).json({
            message: 'Failed to fetch job seekers',
            error: error.message
        });
    }
};


// GET ONE JOB SEEKER PROFILE (COMPANY ONLY)
export const getJobSeeker = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: 'Invalid profile ID'
            });
        }

        const profile = await JobSeekerProfile.findOne({
            _id: id,
            isDiscoverable: true
        }).populate('owner', 'username');

        if (!profile) {
            return res.status(404).json({
                message: 'Job seeker profile not found'
            });
        }

        return res.status(200).json({ profile });

    } catch (error) {
        return res.status(500).json({
            message: 'Failed to fetch job seeker',
            error: error.message
        });
    }
};


export const deleteMyProfile = async (req, res) => {
    try {
        const profile = await JobSeekerProfile.findOne({
            owner: req.user.id
        });

        if (!profile) {
            return res.status(404).json({
                message: 'Jobseeker profile not found'
            });
        }

        await JobSeekerProfile.findByIdAndDelete(profile._id);

        await User.findByIdAndDelete(req.user.id);

        res.status(200).json({
            message: 'Jobseeker profile and user account deleted successfully'
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};