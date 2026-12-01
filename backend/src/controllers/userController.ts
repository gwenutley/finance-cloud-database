import { Request, Response } from 'express';
import { User } from '../models/userModel';

//create a new user
//POST/api/users
export const createUser = async (req: Request, res: Response): Promise<void> => {
    try {
        const user = await User.create(req.body);
        res.status(201).json(user);
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Server error';
        res.status(400).json({ message });
    }
};

//get all the users
//Get api/users
export const getUser = async (req: Request, res: Response): Promise<void> => {
    try {
        const users = await User.find();
        res.status(200).json(users);
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Server Error';
        res.status(500).json({ message });
    }
};

//get one user by its id
//Get /api/users/:id
export const getUserById = async (req: Request, res: Response): Promise<void> => {
    try {
        const user = await User.findById(req.params.id);
        if(!user) {
            res.status(404).json({ message: "User not found"});
            return
        }
        res.status(200).json(user);
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Server error';
        res.status(500).json({ message });
    }
}

//update user infromation by id
// PUT /api/items/:id
export const updateUser = async (req: Request, res: Response): Promise<void> => {
    try {
        const user = await User.findByIdAndUpdate(req.params.id, req.body, { 
            new: true,
            runValidators: true,
        });
        if(!user) {
            res.status(404).json({ message: 'User not found'});
            return
        }
        res.status(200).json(user);
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Server Error';
        res.status(400).json({ message });
    }
};

//Delete a user by id
//DELETE /api/users/:id
export const deleteUser = async (req: Request, res: Response): Promise<void> => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);
        if(!user) {
            res.status(404).json({ message: 'User not found'})
            return;
        }
        res.status(200).json({ message: 'User deleted successfully'});
    } catch (error) {
        const message = error instanceof  Error ? error.message : 'Server Error';
        res.status(500).json({ message });
    }
};