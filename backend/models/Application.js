import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema({
    job: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Job',
        required: true
    },

    company: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Company',
        required: true
    },

    applicant: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    jobSeekerProfile: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'JobSeekerProfile',
        required: true
    },

    applicantDetails: {
        fullName: String,
        email: String,
        phone: String,
        location: String,
        headline: String,
        summary: String,
        skills: [String],
        experienceLevel: String,
        yearsOfExperience: Number,
        education: String,
        resumeUrl: String
    },

    status: {
        type: String,
        enum: [
            'Applied',
            'Reviewing',
            'Shortlisted',
            'Interview',
            'Rejected',
            'Hired',
            'Withdrawn'
        ],
        default: 'Applied'
    }

}, { timestamps: true });

// applicationSchema.index(
//     { job: 1, applicant: 1 },
//     { unique: true }
// );

const Application = mongoose.model('Application', applicationSchema);

export default Application;