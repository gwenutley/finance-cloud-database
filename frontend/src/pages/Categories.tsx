import { useState, useEffect, type FormEvent } from 'react';
import type { Category } from '../types/Category';
import { getCategories, addCategory, deleteCategory } from '../services/CategoryService';

function Categories() {
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);
    const [categoryError, setCategoryError] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    //update category components
    const [editingId, setEditingId] = useState<string | null>(null);
    const [editName, setEditName] = useState('');
    const [editDescription, setEditDescription] = useState('');

    const userId = '6b104584261804706113a1d1';

    useEffect(() => {
        async function loadData(): Promise<void> {
            const [categoryResult] = await Promise.allSettled([
                getCategories(userId)
            ]);

            if (categoryResult.status === 'fulfilled') {
                setCategories(categoryResult.value);
            } else {
                console.error('Category error:', categoryResult.reason);
                setCategoryError('Could not load the categories.');
            }

            setLoading(false);
        }

        void loadData();
    }, []);

    async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
        event.preventDefault();

        try {
            await addCategory({
                userId,
                name: name.trim(),
                description: description.trim()
            });

            setCategories(await getCategories(userId));

            setName('');
            setDescription('');
            setShowForm(false);
        } catch (error) {
            console.error('Error adding category:', error);
        }
    }

    async function handleDelete(id: string): Promise<void> {
        try {
            await deleteCategory(id);
            setCategories(await getCategories(userId));
        } catch (error) {
            console.error('Error deleting category:', error);
        }
    }

    function handleEdit(category: Category): void {
        setEditingId(category._id);
        setEditName(category.name);
        setEditDescription(category.description);
    }

    return (
        <div className="categories">
            <div className="category-header">
                <h2>Your Categories</h2>
                <button type="button" onClick={() => setShowForm(!showForm)}>{showForm ? 'Cancel' : 'Add Category'}</button>
            </div>
            {showForm && (
                <form onSubmit={handleSubmit}>
                    <label htmlFor="category-name">Name</label>
                    <input  
                        id="category-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                    <label htmlFor="category-description">Description</label>
                    <input
                        id="category-description"
                        type="text"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        required
                    />
                    <button type="submit">Save Category</button>
                </form>
            )}
            {loading && <p>Loading categories...</p>}
            {categoryError && <p role="alert">{categoryError}</p>}
            {!loading && !categoryError && categories.length === 0 && (
                <p>No categories found.</p>
            )}
            {!loading && !categoryError && categories.length > 0 && (
                <section className="category-list">
                    {categories.map((category) => (
                        <article className="category-card" key={category._id}>
                            <h3>{category.name}</h3>
                            <p>{category.description}</p>
                            <button type="button" onClick={() => handleDelete(category._id)}>
                                Delete
                            </button>
                            <button type="button" onClick={() => handleEdit(category)}>
                                Edit
                            </button>
                        </article>
                    ))}
                </section>
            )}
        </div>
    );
}

export default Categories;
    
    

