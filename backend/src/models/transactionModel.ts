import mongoose, { Document, Schema } from 'mongoose';

export interface Transaction extends Document {
    userId: mongoose.Types.ObjectId;
    budgetId: mongoose.Types.ObjectId;
    categoryId: mongoose.Types.ObjectId;
    amount: number;
    description: string;
    createdAt: Date;
    updatedAt: Date;
};

const TransactionSchema: Schema<Transaction> = new Schema(
    {
        userId: {
            type: mongoose.Types.ObjectId,
            ref: 'User',
            required: true
        },
        budgetId: {
            type: mongoose.Types.ObjectId,
            ref: 'Budget',
            required: true
        },
        categoryId: {
            type: mongoose.Types.ObjectId,
            ref: 'Category',
            required: true
        },
        amount: {
            type: Number,
            required: true,
            min: [0.01, 'Amount must be greater than zero']
        },
        description: {
            type: String,
            trim: true,
            required: true
        },
    },
    {
        timestamps: true
    }
);

export const Transaction = mongoose.model<Transaction>('Transaction', TransactionSchema);