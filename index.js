import express from 'express';
const app = express();
import 'dotenv/config';
import authRoutes from './src/routes/authRoutes.js';
import userRoutes from './src/routes/userRoutes.js';
import dbConnect from './src/config/db.js';
import cookieParser from 'cookie-parser';
const PORT = process.env.PORT || 5000;

import cors from 'cors';
app.use(cors());

app.use(express.json());
app.use(cookieParser());
dbConnect();
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});