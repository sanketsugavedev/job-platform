
import mongoose from 'mongoose';

const jobSeekerProfileSchema = new mongoose.Schema(
    {
        owner: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
            unique: true
        },

        fullName: {
            type: String,
            required: true,
            trim: true
        },

        phone: {
            type: String,
            default: '',
            trim: true
        },

        location: {
            type: String,
            required: true,
            trim: true
        },

        headline: {
            type: String,
            default: '',
            trim: true
        },

        summary: {
            type: String,
            default: ''
        },

        skills: {
            type: [String],
            default: []
        },

        experienceLevel: {
            type: String,
            enum: ['Fresher', 'Entry-level', 'Junior', 'Mid-level', 'Senior', 'Lead'],
            required: true
        },

        yearsOfExperience: {
            type: Number,
            min: 0,
            default: 0
        },

        education: {
            type: String,
            default: ''
        },

        resumeUrl: {
            type: String,
            default: ''
        },

        // Candidates must opt in before companies can discover their profiles.
        isDiscoverable: {
            type: Boolean,
            default: false
        }
    },
    { timestamps: true }
);

const JobSeekerProfile = mongoose.model(
    'JobSeekerProfile',
    jobSeekerProfileSchema
);

export default JobSeekerProfile;
