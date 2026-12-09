import { Request, Response } from 'express';
import { Budget } from '../models/budgetModel';
import { User } from '../models/userModel';
import { Category } from '../models/categoryModel';
import { transaction } from '../models/transactionModel';

//create a new budget
//POST/api/budgets
export const createBudget = async (req: Request, res: Response): Promise<void> => {
    try {
        //check the user and categories exist
        const { userId, allocations } = req.body;
        //check user exists
        const user = await User.findById(userId);
        if (!user) {
            res.status(404).json({ message: "User not found" });
            return;
        }
        //make sure the allocations are there
        if (!Array.isArray(allocations) || allocations.length === 0) {
            res.status(400).json({ message: "At least one allocation is necessary" });
            return;
        }
        //prevent duplicate categories 
        const categoryIds = allocations.map((allocation: any) =>
            allocation.categoryId.toString()
        );
        if (new Set(categoryIds).size !== categoryIds.length) {
            res.status(400).json({ message: "Duplicate categories in allocations" });
            return;
        }
        //check all categories exist 
        for (const allocation of allocations) {
            const category = await Category.findById(allocation.categoryId);
            if (!category) {
                res.status(404).json({ message: `Category with ID ${allocation.categoryId} not found` });
                return;
            }
            //make sure the category belongs to the user
            if (category.userId.toString() !== userId) {
                res.status(403).json({ message: `Category with ID ${allocation.categoryId} does not belong to the user` });
                return;
            }
        }
        //create the budget
        const budget = await Budget.create(req.body);
        res.status(201).json(budget);
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Server error';
        res.status(400).json({ message });
    }
}

//get all the budgets for a specific user
//Get api/budgets
export const getBudgets = async (req: Request, res: Response): Promise<void> => {
    try {
        const budgets = await Budget.find({ userId: req.params.userId }).populate('allocations.categoryId');
        res.status(200).json(budgets);
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Server Error';
        res.status(500).json({ message });
    }   
};

//get one budget by its id
//Get /api/budgets/:id
export const getBudgetById = async (req: Request, res: Response): Promise<void> => {
    try {
        const budget = await Budget.findById(req.params.id).populate('allocations.categoryId');
        if(!budget) {
            res.status(404).json({ message: "Budget not found"});
            return
        }
        res.status(200).json(budget);
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Server error';
        res.status(500).json({ message });
    }
};

//update budget information by id
//PUT /api/budgets/:id
export const updateBudget = async (req: Request, res: Response): Promise<void> => {
    try {
        const budget = await Budget.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true  });
        if (!budget) {
            res.status(404).json({ message: "Budget not found" });
            return;
        }
        res.status(200).json(budget);
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Server error';
        res.status(500).json({ message });
    }
};

//delete budget by id
//DELETE /api/budgets/:id
export const deleteBudget = async (req:Request, res: Response): Promise<void> => {
    try {
        const budget = await Budget.findByIdAndDelete(req.params.id);
        if (!budget) {
            res.status(404).json({ message: "Budget not found" });
            return;
        }
        //check for transactions associated with this budget
        const transactions = await transaction.findOne({ budgetId: req.params.id });
        if (transactions) {
            res.status(400).json({ message: "Cannot delete budget with associated transactions" });
            return;
        }
        //continue with deletion of the budget
        res.status(200).json({ message: "Budget deleted successfully" });
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Server error';
        res.status(500).json({ message });
    }   
};

