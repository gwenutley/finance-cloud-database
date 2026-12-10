import type { Transaction } from '../types/Transaction';

export async function getTransactions(userId: string): Promise<Transaction[]> {
    const response = await fetch(
        `http://localhost:5000/api/transactions/user/${userId}`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch transactions");
    }

    const data: Transaction[] = await response.json();
    return data;
}

//to send transaction data from the backend
type NewTransaction = Pick<
    Transaction,
    'userId' | 'budgetId' | 'categoryId' | 'amount' | 'description'
>;

export async function addTransaction(transaction: NewTransaction): Promise<Transaction> {
    const response = await fetch('http://localhost:5000/api/transactions', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(transaction)
    });

    if (!response.ok) {
        throw new Error('Failed to add transaction');
    }

    const data: Transaction = await response.json();
    return data;
}


// Delete a transaction.
export async function deleteTransaction(id: string): Promise<void> {
    const response = await fetch(`http://localhost:5000/api/transactions/${id}`, {
        method: 'DELETE'
    });

    if (!response.ok) {
        throw new Error('Failed to delete transaction');
    }
}

// Update a transaction.
type UpdatedTransaction = Pick<
    Transaction,
    'budgetId' | 'categoryId' | 'amount' | 'description'
>;

export async function updateTransaction(id: string, transaction: UpdatedTransaction): Promise<Transaction> {
    const response = await fetch(`http://localhost:5000/api/transactions/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(transaction)
    });

    if(!response.ok) {
        throw new Error('Failed to update transaction');
    }

    const data: Transaction = await response.json();
    return data;
}

