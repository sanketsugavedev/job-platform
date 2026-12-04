
import mongoose from 'mongoose';

const companySchema = new mongoose.Schema(
    {
        owner: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
            unique: true
        },

        companyName: {
            type: String,
            required: true,
            trim: true
        },

        logo: {
            type: String,
            default: ''
        },

        description: {
            type: String,
            required: true
        },

        website: {
            type: String,
            default: ''
        },

        industry: {
            type: String,
            required: true
        },

        location: {
            type: String,
            required: true
        },

        companySize: {
            type: String,
            enum: [
                '1-10',
                '11-50',
                '51-200',
                '201-500',
                '501-1000',
                '1000+'
            ],
            default: '1-10'
        }
    },
    {
        timestamps: true
    }
);

const Company = mongoose.model('Company', companySchema);

export default Company;
