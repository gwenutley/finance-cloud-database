export interface BudgetAllocation {
    categoryId?: string | { _id: string };
    categoryName: string;
    plannedAmount: number;
}

export interface Budget {
    _id: string;
    userId: string;
    month: number;
    year: number;
    plannedIncome: number;
    plannedExpenses: number;
    allocations: BudgetAllocation[];
}