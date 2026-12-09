import mongoose, { Document, Schema } from 'mongoose';

export interface Category extends Document {
    userId: mongoose.Types.ObjectId;
    name: string;
    description: string;
}

const CategorySchema: Schema<Category> = new Schema(
    {
        userId: {
            type: mongoose.Types.ObjectId,
            ref: 'User',
            required: true
        },
        name: {
            type: String,
            required: true
        },
        description: {
            type: String,
            required: true
        }
    }
);

export const Category = mongoose.model<Category>('Category', CategorySchema);