import { useEffect, useState, type FormEvent } from 'react';
import {
    addTransaction,
    deleteTransaction,
    getTransactions,
    updateTransaction
} from '../services/TransactionService';
import type { Transaction } from '../types/Transaction';
import { getBudgets } from '../services/BudgetService';
import type { Budget } from '../types/Budget';
import { getCategories } from '../services/CategoryService';
import type { Category } from '../types/Category';

const userId = '6b104584261804706113a1d1';

function Transactions() {
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [loading, setLoading] = useState(true);
    const [transactionError, setTransactionError] = useState('');
    //states for the form fields
    const [showForm, setShowForm] = useState(false);
    const [description, setDescription] = useState('');
    const [amount, setAmount] = useState('');
    const [budgetId, setBudgetId] = useState('');
    const [categoryId, setCategoryId] = useState('');
    //state for budgets and categories
    const [budgets, setBudgets] = useState<Budget[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [formError, setFormError] = useState('');
    const [submitting, setSubmitting] = useState(false);
    //states for deleting functions
    const [editingId, setEditingId] = useState<string | null>(null);
    const [editingBudgetId, setEditingBudgetId] = useState('');
    const [editingCategoryId, setEditingCategoryId] = useState('');
    const [editAmount, setEditAmount] = useState('');
    const [editDescription, setEditDescription] = useState('');
    
    useEffect(() => {
        async function loadTransactions(): Promise<void> {
            try {
                const [transactionData, budgetData, categoryData] = await Promise.all([
                    getTransactions(userId),
                    getBudgets(userId),
                    getCategories(userId)
                ]);

                setTransactions(transactionData);
                setBudgets(budgetData);
                setCategories(categoryData);
            
            } catch(error) {
                console.error('Error loading Data', error);
                setTransactionError('could not load data');
            } finally {
                setLoading(false);
            }
        }
        void loadTransactions();
    }, []);

    const selectedBudget = budgets.find((budget) => budget._id === budgetId);
    const selectedCategoryIds = new Set(
        selectedBudget?.allocations.map((allocation) =>
            typeof allocation.categoryId === 'string'
                ? allocation.categoryId
                : allocation.categoryId?._id
        ).filter((id): id is string => Boolean(id)) ?? []
    );
    const availableCategories = categories.filter((category) =>
        selectedCategoryIds.has(category._id)
    );
    const editingBudget = budgets.find(
        (budget) => budget._id === editingBudgetId
    );
    const editingCategoryIds = new Set(
        editingBudget?.allocations.map((allocation) =>
            typeof allocation.categoryId === 'string'
                ? allocation.categoryId
                : allocation.categoryId?._id
        ).filter((id): id is string => Boolean(id)) ?? []
    );
    const availableEditCategories = categories.filter((category) =>
        editingCategoryIds.has(category._id)
    );

    async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
        event.preventDefault();
        setFormError('');
        setSubmitting(true);

        try {
            await addTransaction({
                userId,
                description: description.trim(),
                amount: Number(amount),
                budgetId,
                categoryId
            });

            setTransactions(await getTransactions(userId));
            setDescription('');
            setAmount('');
            setBudgetId('');
            setCategoryId('');
            setShowForm(false);
        } catch (error) {
            console.error('Error adding transaction:', error);
            setFormError('Could not save transaction. Please try again.');
        } finally {
            setSubmitting(false);
        }
    }

    //delete function
    async function handleDelete(id: string): Promise<void> {
        try {
            await deleteTransaction(id);
            setTransactions(await getTransactions(userId));
        } catch (error) {
            console.error('Error deleting transaction:', error);
            setTransactionError('Could not delete the transaction. Please try again.');
        }
    }
    
    function handleEdit(transaction: Transaction): void {
        setEditingId(transaction._id);
        setEditingBudgetId(transaction.budgetId);
        setEditingCategoryId(transaction.categoryId);
        setEditAmount(String(transaction.amount));
        setEditDescription(transaction.description);
        setFormError('');
    }

    function handleCancelEdit(): void {
        setEditingId(null);
        setEditingBudgetId('');
        setEditingCategoryId('');
        setEditAmount('');
        setEditDescription('');
        setFormError('');
    }

    async function handleUpdate(
        event: FormEvent<HTMLFormElement>,
        id: string
    ): Promise<void> {
        event.preventDefault();
        setFormError('');
        setSubmitting(true);

        try {
            await updateTransaction(id, {
                budgetId: editingBudgetId,
                categoryId: editingCategoryId,
                amount: Number(editAmount),
                description: editDescription.trim()
            });
            setTransactions(await getTransactions(userId));
            handleCancelEdit();
        } catch (error) {
            console.error('Error updating transaction:', error);
            setFormError('Could not update transaction. Please try again.');
        } finally {
            setSubmitting(false);
        }
    }

    //calculate information for the most recent transactions
    const recentTransactions = [...transactions]
        .sort((a, b) =>
            new Date(b.createdAt).getTime()
            - new Date(a.createdAt).getTime()
    ).slice(0,10);

    const currencyFormatter = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    });

    return (
        <div className="transactions">
            <div className="transaction-header">
                <h2>Your Transactions</h2>
                <button
                    type="button"
                    onClick={() => setShowForm((current) => !current)}
                >
                    {showForm ? 'Cancel' : 'Add Transaction'}
                </button>
            </div>
            {showForm && (
                <form onSubmit={handleSubmit}>
                    <label htmlFor="transaction-budget">Budget</label>
                    <select 
                        id="transaction-budget"
                        value={budgetId}
                        onChange={(e) => {
                            setBudgetId(e.target.value);
                            setCategoryId('');
                        }}
                        required
                    >
                        <option value="">Select a budget</option>
                        {budgets.map((budget) => (
                            <option key={budget._id} value={budget._id}>
                                {budget.month}/{budget.year}
                            </option>
                        ))}
                    </select>
                    <label htmlFor="transaction-category">Category</label>
                    <select
                        id="transaction-category"
                        value={categoryId}
                        onChange={(e) => setCategoryId(e.target.value)}
                        required
                    >
                        <option value="">Select a Category</option>
                        {availableCategories.map((category) => (
                            <option key={category._id} value={category._id}>
                                {category.name}
                            </option>
                        ))}
                    </select>
                    <label htmlFor="transaction-description">Description</label>
                    <input
                        id="transaction-description"
                        type="text"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        required
                    />
                    <label htmlFor="transaction-amount">Amount</label>
                    <input
                        id="transaction-amount"
                        type="number"
                        min="0.01"
                        step="0.01"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        required
                    />
                    {formError && <p role="alert">{formError}</p>}
                    <button type="submit" disabled={submitting}>
                        {submitting ? 'Saving...' : 'Save Transaction'}
                    </button>
                </form>
            )}
            {loading && <p>Loading transactions...</p>}
            {transactionError && <p role="alert">{transactionError}</p>}

            {!loading && !transactionError && transactions.length === 0 && (
                <p>No transactions found.</p>
            )}

            {!loading && !transactionError && transactions.length > 0 && (
                <section className="transaction-list">
                    {recentTransactions.map((transaction) => (
                        <article
                            className="transaction-card"
                            key={transaction._id}
                        >
                            {editingId === transaction._id ? (
                                <form onSubmit={(event) =>
                                    void handleUpdate(event, transaction._id)
                                }>
                                    <label htmlFor={`edit-budget-${transaction._id}`}>
                                        Budget
                                    </label>
                                    <select
                                        id={`edit-budget-${transaction._id}`}
                                        value={editingBudgetId}
                                        onChange={(event) => {
                                            setEditingBudgetId(event.target.value);
                                            setEditingCategoryId('');
                                        }}
                                        required
                                    >
                                        <option value="">Select a budget</option>
                                        {budgets.map((budget) => (
                                            <option key={budget._id} value={budget._id}>
                                                {budget.month}/{budget.year}
                                            </option>
                                        ))}
                                    </select>

                                    <label htmlFor={`edit-category-${transaction._id}`}>
                                        Category
                                    </label>
                                    <select
                                        id={`edit-category-${transaction._id}`}
                                        value={editingCategoryId}
                                        onChange={(event) =>
                                            setEditingCategoryId(event.target.value)
                                        }
                                        required
                                    >
                                        <option value="">Select a category</option>
                                        {availableEditCategories.map((category) => (
                                            <option
                                                key={category._id}
                                                value={category._id}
                                            >
                                                {category.name}
                                            </option>
                                        ))}
                                    </select>

                                    <label htmlFor={`edit-description-${transaction._id}`}>
                                        Description
                                    </label>
                                    <input
                                        id={`edit-description-${transaction._id}`}
                                        type="text"
                                        value={editDescription}
                                        onChange={(event) =>
                                            setEditDescription(event.target.value)
                                        }
                                        required
                                    />

                                    <label htmlFor={`edit-amount-${transaction._id}`}>
                                        Amount
                                    </label>
                                    <input
                                        id={`edit-amount-${transaction._id}`}
                                        type="number"
                                        min="0.01"
                                        step="0.01"
                                        value={editAmount}
                                        onChange={(event) =>
                                            setEditAmount(event.target.value)
                                        }
                                        required
                                    />

                                    {formError && <p role="alert">{formError}</p>}
                                    <button type="submit" disabled={submitting}>
                                        {submitting ? 'Updating...' : 'Update Transaction'}
                                    </button>
                                    <button type="button" onClick={handleCancelEdit}>
                                        Cancel
                                    </button>
                                </form>
                            ) : (
                                <>
                                    <h3>{transaction.description}</h3>
                                    <p>
                                        Amount:{' '}
                                        {currencyFormatter.format(transaction.amount)}
                                    </p>
                                    <p>
                                        Date:{' '}
                                        {new Date(transaction.createdAt).toLocaleDateString()}
                                    </p>
                                    <button
                                        type="button"
                                        onClick={() => handleEdit(transaction)}
                                    >
                                        Edit
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => void handleDelete(transaction._id)}
                                    >
                                        Delete
                                    </button>
                                </>
                            )}
                        </article>
                    ))}
                </section>
            )}

        </div>
    );
}

export default Transactions;