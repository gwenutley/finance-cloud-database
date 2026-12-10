import type { Budget } from '../types/Budget';

export async function getBudgets(userId: string): Promise<Budget[]> {
    const response = await fetch(
        `http://localhost:5000/api/budgets/user/${userId}`
    );

    if (!response.ok) {
        throw new Error('Failed to fetch budgets');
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
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(budget)
    });

    if (!response.ok) {
        throw new Error('Failed to add budget');
    }

    const data: Budget = await response.json();
    return data;
}

// Delete a budget.
export async function deleteBudget(id: string): Promise<void> {
    const response = await fetch(`http://localhost:5000/api/budgets/${id}`, {
        method: 'DELETE'
    });

    if (!response.ok) {
        throw new Error('Failed to delete budget');
    }
}

// Update a budget.
type UpdatedBudget = Pick<
    Budget,
    'month' | 'year' | 'plannedIncome' | 'plannedExpenses' | 'allocations'
>;

export async function updateBudget(id: string, budget: UpdatedBudget): Promise<Budget> {
    const response = await fetch(`http://localhost:5000/api/budgets/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(budget)
    });

    if(!response.ok) {
        throw new Error('Failed to update budget');
    }

    const data: Budget = await response.json();
    return data;
}

