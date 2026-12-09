//start the API routes running
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectToMongoDB } from './config/db';
import userRoute from './routes/userRoute';
import budgetRoute from './routes/budgetRoute';
import CategoryRoute from './routes/categoryRoute';
import TransactionRoute from './routes/transactionRoute';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get('/', (req, res) => {
    res.send('Personal Finance Manager API is running!');
});

//routes
app.use('/api/users', userRoute);
app.use('/api/budgets', budgetRoute);
app.use('/api/categories', CategoryRoute);
app.use('/api/transactions', TransactionRoute);

// Start server after connection to MongoDB
const startServer = async () => {
    try{
        await connectToMongoDB();

        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });
    } catch(error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
    
};

startServer();