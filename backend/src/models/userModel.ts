import mongoose, {Document, Schema} from 'mongoose';

export interface User extends Document {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    createdAt: Date;
    updatedAt: Date;
}

const UserSchema: Schema<User> = new Schema(
    {
        firstName: {
            type: String,
            required: [true, "Please provide a first name"],
            trim: true,
        },
        lastName: {
            type: String,
            required: [true, "Please provide a last name"],
            trim: true,
        },
        email: {
            type: String,
            required: [true, "Please provide a valid email"],
            match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please provide a valid email'],
            unique: true,
            trim: true,
        },
        phone: {
            type: String,
            trim: true,
        },
    },
    {
        timestamps: true,
    }
);

export const User = mongoose.model<User>('User', UserSchema);