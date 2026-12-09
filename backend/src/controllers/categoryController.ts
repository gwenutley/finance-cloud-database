import { Request, Response } from 'express';
import { Category } from '../models/categoryModel';

//create a new category
//POST/api/categories
export const createCategory = async (req: Request, res: Response): Promise<void> => {
    try {
        const category = await Category.create(req.body);
        res.status(201).json(category);
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Server error';
        res.status(400).json({ message });
    }
};

//get all the categories for a specific user
//Get api/categories
export const getCategories = async (req: Request, res: Response): Promise<void> => {
    try {
        const categories = await Category.find({ userId: req.params.userId });
        res.status(200).json(categories);
    } catch (error ) {
        const message = error instanceof Error ? error.message : 'Server Error';
        res.status(500).json({ message });
    }
};

//get one category by its id
//GET /api/categories/:id
export const getCategoryById = async (req: Request, res: Response): Promise<void> => {
    try {
        const category = await Category.findById(req.params.id);
        if(!category) {
            res.status(404).json({ message: "Category not found"});
            return
        }
        res.status(200).json(category);
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Server Error';
        res.status(500).json({ message });
    }
};

//update category information by id
//PUT /api/categories/:id
export const updateCategory = async (req: Request, res: Response): Promise<void> => {
    try {
        const category = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!category) {
            res.status(404).json({ message: "Category not found" });
            return;
        }
        res.status(200).json(category);
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Server Error';
        res.status(500).json({ message });
    }
};

//delete category by id
//DELETE /api/categories/:id
export const deleteCategory = async (req: Request, res: Response): Promise<void> => {
    try {   
        const category = await Category.findByIdAndDelete(req.params.id);
        if (!category) {
            res.status(404).json({ message: "Category not found" });
            return;
        }
        res.status(200).json({ message: "Category deleted successfully" });
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Server Error';
        res.status(500).json({ message });
    }
}