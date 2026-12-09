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