import type { Budget } from '../types/Budget';

export async function getBudgets(userId: string): Promise<Budget[]> {
    const response = await fetch(
        `http://localhost:5000/api/budgets/user/${userId}`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch budgets");
    }

    const data: Budget[] = await response.json();
    return data;
}


//send new budget data to the database
type NewBudget = Pick<
    Budget,
    'userId' | 'month' | 'year' | 'plannedIncome' | 'plannedExpenses' | 'allocations'
>;

export async function addBudget(budget: NewBudget): Promise<Budget> {
    const response = await fetch('http://localhost:5000/api/budgets', {
        method: 'POST',
        headers: {
            'Content-type': 'application/json'
        },
        body:JSON.stringify(budget)
    });

    if (!response.ok) {
        throw new Error('Failed to add budget');
    }

    const data: Budget = await response.json();
    return data;
}
