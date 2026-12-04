import User from '../models/User.js';
import mongoose from 'mongoose';
import Company from '../models/Company.js';

// CREATE COMPANY
export const createCompany = async (req, res) => {
    try {
        const existingCompany = await Company.findOne({
            owner: req.user.id
        });

        if (existingCompany) {
            return res.status(409).json({
                message: 'You already have a company profile'
            });
        }

        const {
            companyName,
            description,
            website,
            industry,
            location,
            companySize
        } = req.body;

        const company = await Company.create({
            owner: req.user.id,
            companyName,
            description,
            website,
            industry,
            location,
            companySize
        });

        return res.status(201).json({
            message: 'Company profile created successfully',
            company
        });

    } catch (error) {
        return res.status(500).json({
            message: 'Failed to create company profile',
            error: error.message
        });
    }
};


// GET MY COMPANY PROFILE
export const getMyCompany = async (req, res) => {
    try {
        const company = await Company.findOne({
            owner: req.user.id
        });

        if (!company) {
            return res.status(404).json({
                message: 'Company profile not found'
            });
        }

        return res.status(200).json({
            company
        });

    } catch (error) {
        return res.status(500).json({
            message: 'Failed to fetch company profile',
            error: error.message
        });
    }
};


// UPDATE MY COMPANY PROFILE
export const updateCompany = async (req, res) => {
    try {
        const {
            companyName,
            description,
            website,
            industry,
            location,
            companySize,
            logo
        } = req.body;

        const updates = {
            companyName,
            description,
            website,
            industry,
            location,
            companySize,
            logo
        };

        // Remove fields that were not provided
        Object.keys(updates).forEach((key) => {
            if (updates[key] === undefined) {
                delete updates[key];
            }
        });

        const company = await Company.findOneAndUpdate(
            { owner: req.user.id },
            { $set: updates },
            {
                new: true,
                runValidators: true
            }
        );

        if (!company) {
            return res.status(404).json({
                message: 'Company profile not found'
            });
        }

        return res.status(200).json({
            message: 'Company profile updated successfully',
            company
        });

    } catch (error) {
        return res.status(500).json({
            message: 'Failed to update company profile',
            error: error.message
        });
    }
};


// DELETE MY COMPANY PROFILE
export const deleteCompany = async (req, res) => {
    try {
        const company = await Company.findOne({ owner: req.user.id });

        if (!company) {
            return res.status(404).json({
                message: 'Company profile not found'
            });
        }

        await Company.findByIdAndDelete(company._id);

        await User.findByIdAndDelete(req.user.id);

        res.status(200).json({
            message: 'Company and user account deleted successfully'
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// GET COMPANY BY ID (PUBLIC)
export const getCompany = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: 'Invalid company ID'
            });
        }

        const company = await Company.findById(id)
            .select('-owner -__v');

        if (!company) {
            return res.status(404).json({
                message: 'Company not found'
            });
        }

        return res.status(200).json({
            company
        });

    } catch (error) {
        return res.status(500).json({
            message: 'Failed to fetch company',
            error: error.message
        });
    }
};
