import { useEffect, useState } from 'react';
import { getBudgets } from '../services/BudgetService';
import type { Budget } from '../types/Budget';
import { getTransactions } from '../services/TransactionService';
import type { Transaction } from '../types/Transaction';

const userId = '6b104584261804706113a1d1';

function Dashboard() {
    const [budgets, setBudgets] = useState<Budget[]>([]);
    const [loading, setLoading] = useState(true);
    const [budgetError, setBudgetError] = useState('');
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [transactionError, setTransactionError] = useState('');

    useEffect(() => {
        async function loadData(): Promise<void> {
            const [budgetResult, transactionResult] = await Promise.allSettled([
                getBudgets(userId),
                getTransactions(userId)
            ]);

            if (budgetResult.status === 'fulfilled') {
                setBudgets(budgetResult.value);
            } else {
                console.error('Budget error:', budgetResult.reason);
                setBudgetError('Could not load the budgets.');
            }

            if (transactionResult.status === 'fulfilled') {
                setTransactions(transactionResult.value);
            } else {
                console.error('Transaction error:', transactionResult.reason);
                setTransactionError('Could not load the transactions.');
            }

            setLoading(false);
        }

        void loadData();
    }, []);

    //calculate summary info for most recent budgets
    const recentBudgets = [...budgets]
        .sort((a, b) =>
            b.year - a.year || b.month - a.month
    ).slice(0,3);

    const latestBudget = recentBudgets[0];

    const income = latestBudget?.plannedIncome ?? 0;
    const expenses = latestBudget?.plannedExpenses ?? 0;
    const savings = income - expenses;

    const currencyFormatter = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    });

    return (
        <div className="dashboard">
            <h2>Financial Overview</h2>

            {loading && <p>Loading budgets...</p>}
            {budgetError && <p role="alert">{budgetError}</p>}
            {transactionError && <p role="alert">{transactionError}</p>}
            {!loading && !budgetError && budgets.length === 0 && (
                <p>No budgets found.</p>
            )}

            {budgets.length > 0 && (
                <>
                    <div className="summary-cards">
                        <div className="summary-card">
                            <h3>Income</h3>
                            <p>{currencyFormatter.format(income)}</p>
                        </div>
                        <div className="summary-card">
                            <h3>Expenses</h3>
                            <p>{currencyFormatter.format(expenses)}</p>
                        </div>
                        <div className="summary-card">
                            <h3>Savings</h3>
                            <p>{currencyFormatter.format(savings)}</p>
                        </div>
                    </div>
                </>
            )}
            <section className="monthly-budget">
                <h2>Your Budgets</h2>
                {recentBudgets.map((budget) => (
                    <article className="budget-card" key={budget._id}>
                        <h3>
                            {new Date(budget.year, budget.month - 1)
                                .toLocaleDateString('en-US', {
                                    month: 'long',
                                    year: 'numeric'
                                })}
                        </h3>
                        <p>Income: {currencyFormatter.format(budget.plannedIncome)}</p>
                        <p>Expenses: {currencyFormatter.format(budget.plannedExpenses)}</p>
                        <p>
                            Savings: {currencyFormatter.format(
                                budget.plannedIncome - budget.plannedExpenses
                            )}
                        </p>

                        <h3>Spending by Category</h3>
                        {budget.allocations.map((allocation) => {
                            const allocationCategoryId = typeof allocation.categoryId === 'string'
                                ? allocation.categoryId
                                : allocation.categoryId?._id;
                            
                            const actualSpending = transactions
                                .filter((transaction) => 
                                    transaction.budgetId === budget._id &&
                                    transaction.categoryId === allocationCategoryId
                                )
                                .reduce((total, transaction) => total + transaction.amount, 0);
                            const remaining = allocation.plannedAmount - actualSpending;
                            const percentage = allocation.plannedAmount > 0
                                ? (actualSpending / allocation.plannedAmount) * 100
                                : 0;

                            return (
                                <div
                                    className="category-card"
                                    key={`${budget._id}-${allocation.categoryName}`}
                                >
                                    <div className="category-heading">
                                        <h4>{allocation.categoryName}</h4>
                                        <p>Planned: {currencyFormatter.format(allocation.plannedAmount)}</p>
                                        <p>Spent: {currencyFormatter.format(actualSpending)}</p>
                                        <p>Remaining: {currencyFormatter.format(remaining)}</p>   
                                    </div>

                                    <div className="progress-bar">
                                        <div
                                            className="progress-fill"
                                            style={{
                                                width: `${Math.min(percentage, 100)}%`
                                            }}
                                        />
                                    </div>

                                    <p>{percentage.toFixed(1)}% of budget spent</p>
                                </div>
                            );
                        })}
                    </article>
                ))}
            </section>
        </div>
    );
}

export default Dashboard;
