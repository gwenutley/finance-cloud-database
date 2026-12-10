import { useEffect, useState, type FormEvent } from 'react';
import { 
    addBudget, 
    getBudgets,
    deleteBudget,
    updateBudget
} from '../services/BudgetService';
import type { Budget, BudgetAllocation } from '../types/Budget';
import { getCategories } from '../services/CategoryService';
import type { Category } from '../types/Category';

const userId = '6b104584261804706113a1d1';

function Budgets() {
    const [budgets, setBudgets] = useState<Budget[]>([]);
    const [loading, setLoading] = useState(true);
    const [budgetError, setBudgetError] = useState('');

    // State for a new budget
    const [showForm, setShowForm] = useState(false);
    const [month, setMonth] = useState('');
    const [year, setYear] = useState('');
    const [plannedIncome, setPlannedIncome] = useState('');
    const [plannedExpenses, setPlannedExpenses] = useState('');
    const [categories, setCategories] = useState<Category[]>([]);
    const [allocations, setAllocations] = useState<Record<string, string>>({});
    const [formError, setFormError] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const [editingId, setEditingId] = useState<string | null>(null);
    const [editMonth, setEditMonth] = useState('');
    const [editYear, setEditYear] = useState('');
    const [editPlannedIncome, setEditPlannedIncome] = useState('');
    const [editPlannedExpenses, setEditPlannedExpenses] = useState('');
    const [editAllocations, setEditAllocations] = useState<BudgetAllocation[]>([]);


    useEffect(() => {
        async function loadBudget(): Promise<void> {
            try {
                const [budgetData, categoryData] = await Promise.all([
                    getBudgets(userId),
                    getCategories(userId)
                ]);

                setBudgets(budgetData);
                setCategories(categoryData);
            } catch (error) {
                console.error('Error loading data:', error);
                setBudgetError('Could not load budgets or categories.');
            } finally {
                setLoading(false);
            }
        }

        void loadBudget();
    }, []);

    // Handle the form submission
    async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
        event.preventDefault();
        setFormError('');

        // Convert allocations into an array
        const budgetAllocations = Object.entries(allocations)
        .filter(([, amount]) => amount !== '' && Number(amount) > 0)
        .map(([categoryId, amount]) => {
            const category = categories.find(
                (category) => category._id === categoryId
            );

            return {
                categoryId,
                categoryName: category?.name ?? '',
                plannedAmount: Number(amount)
            };
        });

        if (budgetAllocations.length === 0) {
            setFormError('Add at least one spending category allocation.');
            return;
        }

        setSubmitting(true);

        try {
            await addBudget({
                userId,
                month: Number(month),
                year: Number(year),
                plannedIncome: Number(plannedIncome),
                plannedExpenses: Number(plannedExpenses),
                allocations: budgetAllocations
            });

            setBudgets(await getBudgets(userId));
            setMonth('');
            setYear('');
            setPlannedIncome('');
            setPlannedExpenses('');
            setAllocations({});
            setShowForm(false);

        } catch (error) {
            console.error('Error adding budget:', error);
            setFormError('Could not save budget. Please try again.');
        } finally {
            setSubmitting(false);
        }
    }

    async function handleDelete(id: string): Promise<void> {
        try {
            await deleteBudget(id);
            setBudgets(await getBudgets(userId));
        } catch (error) {
            console.error('Error deleting budget:', error);
            setBudgetError('Could not delete the budget. Please try again.');
        }
    }
    
    function handleEdit(budget: Budget): void {
        setEditingId(budget._id);
        setEditMonth(String(budget.month));
        setEditYear(String(budget.year));
        setEditPlannedIncome(String(budget.plannedIncome));
        setEditPlannedExpenses(String(budget.plannedExpenses));
        setEditAllocations(
            budget.allocations.map((allocation) => ({ ...allocation }))
        );
        setFormError('');
    }

    function handleCancelEdit(): void {
        setEditingId(null);
        setEditMonth('');
        setEditYear('');
        setEditPlannedIncome('');
        setEditPlannedExpenses('');
        setEditAllocations([]);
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
            const normalizedAllocations = editAllocations.map((allocation) => ({
                categoryId: typeof allocation.categoryId === 'string'
                    ? allocation.categoryId
                    : allocation.categoryId?._id,
                categoryName: allocation.categoryName,
                plannedAmount: allocation.plannedAmount
            }));

            await updateBudget(id, {
                month: Number(editMonth),
                year: Number(editYear),
                plannedIncome: Number(editPlannedIncome),
                plannedExpenses: Number(editPlannedExpenses),
                allocations: normalizedAllocations
            });
            setBudgets(await getBudgets(userId));
            handleCancelEdit();
        } catch (error) {
            console.error('Error updating budget:', error);
            setFormError('Could not update budget. Please try again.');
        } finally {
            setSubmitting(false);
        }
    }

    function updateAllocationAmount(index: number, amount: string): void {
        setEditAllocations((current) =>
            current.map((allocation, allocationIndex) =>
                allocationIndex === index
                    ? { ...allocation, plannedAmount: Number(amount) }
                    : allocation
            )
        );
    }
    

    return (
        <div className="Budget-home">
            <h2>Your Budgets</h2>
            <button type="button" onClick={() => setShowForm((current) => !current)}>
                {showForm ? 'Cancel' : 'Add Budget'}
            </button>
            {showForm && (
                <form onSubmit={handleSubmit}>
                    <label>Month</label>
                    <select
                        value={month}
                        onChange={(e) => setMonth(e.target.value)}
                        required
                    >
                        <option value="">Select month</option>
                        {Array.from({ length: 12 }, (_, i) => (
                            <option key={i + 1} value={i + 1}>
                                {new Date(2000, i).toLocaleString('en-US', { month: 'long' })}
                            </option>
                        ))}
                    </select>

                    <label>Year</label>
                    <input
                        type="number"
                        value={year}
                        onChange={(e) => setYear(e.target.value)}
                        required
                    />
                    <label>Planned Income</label>
                    <input
                        type="number"
                        min="0"
                        step="0.01"
                        value={plannedIncome}
                        onChange={(e) => setPlannedIncome(e.target.value)}
                        required
                    />
                    <label>Planned Expenses</label>
                    <input
                        type="number"
                        min="0"
                        step="0.01"
                        value={plannedExpenses}
                        onChange={(e) => setPlannedExpenses(e.target.value)}
                        required
                    />
                    <h3>Spending Categories</h3>
                    {categories.map((category) => (
                        <div key={category._id}>
                            <label>{category.name}</label>

                            <input  
                                type="number"
                                min="0"
                                step="0.01"
                                placeholder="Planned amount"
                                value={allocations[category._id] ?? ''}
                                onChange={(e) => 
                                    setAllocations({
                                        ...allocations, 
                                        [category._id]: e.target.value
                                    })
                                }
                            />
                        </div>
                    ))}
                    {formError && <p role="alert">{formError}</p>}
                    <button type="submit" disabled={submitting}>
                        {submitting ? 'Saving...' : 'Save Budget'}
                    </button>
                </form>
            )}
            {loading && <p>Loading budgets...</p>}
            {budgetError && <p role="alert">{budgetError}</p>}
            {!loading && !budgetError && budgets.length === 0 && (
                <p>No budgets found.</p>
            )}
            {!loading && !budgetError && budgets.length > 0 && (
                <section className="budget-list">
                    {budgets.map((budget) => (
                        <article className="budget-card" key={budget._id}>
                            {editingId === budget._id ? (
                                <form onSubmit={(event) =>
                                    void handleUpdate(event, budget._id)
                                }>
                                    <label htmlFor={`edit-month-${budget._id}`}>Month</label>
                                    <select
                                        id={`edit-month-${budget._id}`}
                                        value={editMonth}
                                        onChange={(event) => setEditMonth(event.target.value)}
                                        required
                                    >
                                        {Array.from({ length: 12 }, (_, index) => (
                                            <option key={index + 1} value={index + 1}>
                                                {new Date(2000, index).toLocaleString('en-US', {
                                                    month: 'long'
                                                })}
                                            </option>
                                        ))}
                                    </select>

                                    <label htmlFor={`edit-year-${budget._id}`}>Year</label>
                                    <input
                                        id={`edit-year-${budget._id}`}
                                        type="number"
                                        min="1"
                                        value={editYear}
                                        onChange={(event) => setEditYear(event.target.value)}
                                        required
                                    />

                                    <label htmlFor={`edit-income-${budget._id}`}>
                                        Planned Income
                                    </label>
                                    <input
                                        id={`edit-income-${budget._id}`}
                                        type="number"
                                        min="0"
                                        step="0.01"
                                        value={editPlannedIncome}
                                        onChange={(event) =>
                                            setEditPlannedIncome(event.target.value)
                                        }
                                        required
                                    />

                                    <label htmlFor={`edit-expenses-${budget._id}`}>
                                        Planned Expenses
                                    </label>
                                    <input
                                        id={`edit-expenses-${budget._id}`}
                                        type="number"
                                        min="0"
                                        step="0.01"
                                        value={editPlannedExpenses}
                                        onChange={(event) =>
                                            setEditPlannedExpenses(event.target.value)
                                        }
                                        required
                                    />

                                    {editAllocations.map((allocation, index) => (
                                        <div key={index}>
                                            <label
                                                htmlFor={`edit-allocation-${budget._id}-${index}`}
                                            >
                                                {allocation.categoryName}
                                            </label>
                                            <input
                                                id={`edit-allocation-${budget._id}-${index}`}
                                                type="number"
                                                min="0"
                                                step="0.01"
                                                value={allocation.plannedAmount}
                                                onChange={(event) =>
                                                    updateAllocationAmount(index, event.target.value)
                                                }
                                                required
                                            />
                                        </div>
                                    ))}

                                    {formError && <p role="alert">{formError}</p>}
                                    <button type="submit" disabled={submitting}>
                                        {submitting ? 'Updating...' : 'Update Budget'}
                                    </button>
                                    <button type="button" onClick={handleCancelEdit}>
                                        Cancel
                                    </button>
                                </form>
                            ) : (
                                <>
                                    <h3>{budget.month}/{budget.year}</h3>
                                    <p>Income: {budget.plannedIncome}</p>
                                    <p>Expenses: {budget.plannedExpenses}</p>
                                    <button type="button" onClick={() => handleEdit(budget)}>
                                        Edit
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => void handleDelete(budget._id)}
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

export default Budgets;
