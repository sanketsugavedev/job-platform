import express from 'express';
import cors from 'cors';

import userRoutes from './routes/authRoutes.js';
import companyRoutes from './routes/companyRoutes.js';
import jobRoutes from './routes/jobRoutes.js';
import jobSeekerRoutes from './routes/jobSeekerRoutes.js';
import applicationRoutes from './routes/applicationRoutes.js';

import cookieParser from 'cookie-parser';


const app = express();


app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use('/api/user', userRoutes);
app.use('/api/company', companyRoutes);
app.use('/api/jobs', jobRoutes);
app.use('/api/jobseeker', jobSeekerRoutes);
app.use('/api/applications', applicationRoutes);

export default app;