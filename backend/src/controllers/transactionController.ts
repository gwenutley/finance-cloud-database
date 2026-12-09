import { Request, Response } from 'express';
import { Transaction } from '../models/transactionModel';
import { User } from '../models/userModel';
import { Budget } from '../models/budgetModel';
import { Category } from '../models/categoryModel';


//create a new transaction
//POST/api/transactions
export const createTransaction = async (req: Request, res: Response): Promise<void> => {
    try {
        //check the user, budget and categoy exist 
        const { userId, budgetId, categoryId } = req.body;
        const user = await User.findById(userId);
        if (!user) {
            res.status(404).json({ message: "User not found" });
            return;
        }

        const budget = await Budget.findById(budgetId);
        if (!budget) {
            res.status(404).json({ message: "Budget not found" });
            return;
        }

        const category = await Category.findById(categoryId);
        if (!category) {
            res.status(404).json({ message: "Category not found" });
            return;
        }
        //make sure that the budget and category belong to that same user
        if (budget.userId.toString() !== userId) {
            res.status(403).json({ message: "Budget does not belong to the user" });
            return;
        }

        if (category.userId.toString() !== userId) {
            res.status(403).json({ message: "Category does not belong to the user" });
            return;
        }

        const transaction = await Transaction.create(req.body);
        res.status(201).json(transaction);
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Server error';
        res.status(400).json({ message });
    }
}

//get all the transactions for a spectific user
///GET api/transactions/user/:userId
export const getAllTransactions = async (req: Request, res: Response): Promise<void> => {
    try {
        const transaction = await Transaction.find({ userId: req.params.userId });
        res.status(200).json(transaction);
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Server error';
        res.status(400).json({ message });
    }
};

//get all transactions for a specific budget
//GET api/transactions/budget/:budgetId
export const getTransactionsByBudgetId = async (req: Request, res: Response): Promise<void> => {
    try {
        const transactions = await Transaction.find({ budgetId: req.params.budgetId }); 
        res.status(200).json(transactions);
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Server error';
        res.status(400).json({ message });
    }
};

//get all transactions for a specific category
//GET api/transactions/category/:categoryId
export const getTransactionsByCategoryId = async (req: Request, res: Response): Promise<void> => {
    try {
        const transactions = await Transaction.find({ categoryId: req.params.categoryId });
        res.status(200).json(transactions);
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Server error';
        res.status(400).json({ message });
    }
};

//get one transaction by its id
//GET api/transactions/:id
export const getTransactionById = async (req: Request, res: Response): Promise<void> => {
    try {
        const transaction = await Transaction.findById(req.params.id);
        if(!transaction) {
            res.status(404).json({ message: "Transaction not found"});
            return
        }
        res.status(200).json(transaction);
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Server error';
        res.status(400).json({ message });
    }
}

//update transaction information by id
//PUT api/transactions/:id
export const updateTransaction = async (req: Request, res: Response): Promise<void> => {    
    try {
        const transaction = await Transaction.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!transaction) {
            res.status(404).json({ message: "Transaction not found" });
            return;
        }
        res.status(200).json(transaction);
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Server error';
        res.status(400).json({ message });
    }
};

//delete transaction by id
//DELETE api/transactions/:id
export const deleteTransaction = async (req: Request, res: Response): Promise<void> => {
    try {
        const transaction = await Transaction.findByIdAndDelete(req.params.id);
        if (!transaction) {
            res.status(404).json({ message: "Transaction not found" });
            return;
        }
        res.status(200).json({ message: "Transaction deleted successfully" });
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Server error';
        res.status(400).json({ message });
    }
};

