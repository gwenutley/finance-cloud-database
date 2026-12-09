import { useEffect, useState, type FormEvent } from 'react';
import { addBudget, getBudgets } from '../services/BudgetService';
import type { Budget } from '../types/Budget';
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
        setSubmitting(true);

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

    return (
        <div className="Budget-home">
            <h2>Your Budgets</h2>
            <button onClick={() => setShowForm(!showForm)}>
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
                            <h3>{budget.month}/{budget.year}</h3>
                            <p>Income: {budget.plannedIncome}</p>
                            <p>Expenses: {budget.plannedExpenses}</p>
                        </article>
                    ))}
                </section>
            )}
        </div>
    );
}

export default Budgets;
