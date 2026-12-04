
import mongoose from 'mongoose';

const jobSchema = new mongoose.Schema(
    {
        company: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Company',
            required: true
        },

        title: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            required: true
        },

        responsibilities: {
            type: String,
            required: true
        },

        requirements: {
            type: String,
            required: true
        },

        location: {
            type: String,
            required: true,
            trim: true
        },

        jobType: {
            type: String,
            enum: ['Full-time', 'Part-time', 'Contract', 'Internship', 'Freelance'],
            required: true
        },

        experienceLevel: {
            type: String,
            enum: ['Entry-level', 'Junior', 'Mid-level', 'Senior', 'Lead'],
            required: true
        },

        salaryMin: {
            type: Number,
            min: 0
        },

        salaryMax: {
            type: Number,
            min: 0
        },

        skills: {
            type: [String],
            default: []
        },

        deadline: {
            type: Date,
            default: null
        },

        status: {
            type: String,
            enum: ['active', 'closed'],
            default: 'active'
        }
    },
    { timestamps: true }
);


const Job = mongoose.model('Job', jobSchema);

export default Job;
