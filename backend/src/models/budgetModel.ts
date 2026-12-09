import mongoose, { Schema, Document } from 'mongoose';

export interface Budget extends Document {
    userId: mongoose.Types.ObjectId;
    month: number;
    year: number;
    plannedIncome: number;
    plannedExpenses: number;
    allocations: {
        categoryId: mongoose.Types.ObjectId;
        categoryName: string;
        plannedAmount: number;
    }[];
    createdAt: Date;
    updatedAt: Date;
}

const BudgetSchema: Schema<Budget> = new Schema(
    {
        userId: {
            type: mongoose.Types.ObjectId,
            ref: 'User',
            required: true
        },
        month: {
            type: Number,
            required: true
        },
        year: {
            type: Number,
            required: true
        },
        plannedIncome: {
            type: Number,
            required: true
        },
        plannedExpenses: {
            type: Number,
            required: true
        },
        allocations: [{
            categoryId: {
                type: mongoose.Types.ObjectId,
                ref: 'Category'
            },
            categoryName: {
                type: String,
                required: true
            },
            plannedAmount: {
                type: Number,
                required: true
            }
        }],
        createdAt: {
            type: Date,
            default: Date.now
        },
        updatedAt: {
            type: Date,
            default: Date.now
        }
    }
);

export const Budget = mongoose.model<Budget>('Budget', BudgetSchema);