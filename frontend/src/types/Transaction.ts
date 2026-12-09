export interface Transaction {
    _id: string;
    userId: string;
    budgetId: string;
    categoryId: string;
    amount: number;
    description: string;
    createdAt: string;
    updatedAt: string;
}