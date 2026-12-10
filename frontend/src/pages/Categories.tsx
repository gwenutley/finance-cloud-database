import { useEffect, useState, type FormEvent } from 'react';
import type { Category } from '../types/Category';
import {
    addCategory,
    deleteCategory,
    getCategories,
    updateCategory
} from '../services/CategoryService';

const userId = '6b104584261804706113a1d1';

function Categories() {
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);
    const [categoryError, setCategoryError] = useState('');
    const [formError, setFormError] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [editingId, setEditingId] = useState<string | null>(null);
    const [editName, setEditName] = useState('');
    const [editDescription, setEditDescription] = useState('');

    useEffect(() => {
        async function loadData(): Promise<void> {
            try {
                setCategories(await getCategories(userId));
            } catch (error) {
                console.error('Error loading categories:', error);
                setCategoryError('Could not load the categories.');
            } finally {
                setLoading(false);
            }
        }

        void loadData();
    }, []);

    async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
        event.preventDefault();
        setFormError('');
        setSubmitting(true);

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
            setFormError('Could not save category. Please try again.');
        } finally {
            setSubmitting(false);
        }
    }

    async function handleDelete(id: string): Promise<void> {
        try {
            await deleteCategory(id);
            setCategories(await getCategories(userId));
        } catch (error) {
            console.error('Error deleting category:', error);
            setCategoryError('Could not delete the category. Please try again.');
        }
    }

    function handleEdit(category: Category): void {
        setEditingId(category._id);
        setEditName(category.name);
        setEditDescription(category.description);
        setFormError('');
    }

    function handleCancelEdit(): void {
        setEditingId(null);
        setEditName('');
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
            await updateCategory(id, {
                name: editName.trim(),
                description: editDescription.trim()
            });
            setCategories(await getCategories(userId));
            handleCancelEdit();
        } catch (error) {
            console.error('Error updating category:', error);
            setFormError('Could not update category. Please try again.');
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <div className="categories">
            <div className="category-header">
                <h2>Your Categories</h2>
                <button type="button" onClick={() => setShowForm((current) => !current)}>
                    {showForm ? 'Cancel' : 'Add Category'}
                </button>
            </div>

            {showForm && (
                <form onSubmit={handleSubmit}>
                    <label htmlFor="category-name">Name</label>
                    <input
                        id="category-name"
                        type="text"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        required
                    />

                    <label htmlFor="category-description">Description</label>
                    <input
                        id="category-description"
                        type="text"
                        value={description}
                        onChange={(event) => setDescription(event.target.value)}
                        required
                    />

                    {formError && <p role="alert">{formError}</p>}
                    <button type="submit" disabled={submitting}>
                        {submitting ? 'Saving...' : 'Save Category'}
                    </button>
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
                            {editingId === category._id ? (
                                <form onSubmit={(event) =>
                                    void handleUpdate(event, category._id)
                                }>
                                    <label htmlFor={`edit-name-${category._id}`}>Name</label>
                                    <input
                                        id={`edit-name-${category._id}`}
                                        type="text"
                                        value={editName}
                                        onChange={(event) => setEditName(event.target.value)}
                                        required
                                    />

                                    <label htmlFor={`edit-description-${category._id}`}>
                                        Description
                                    </label>
                                    <input
                                        id={`edit-description-${category._id}`}
                                        type="text"
                                        value={editDescription}
                                        onChange={(event) =>
                                            setEditDescription(event.target.value)
                                        }
                                        required
                                    />

                                    {formError && <p role="alert">{formError}</p>}
                                    <button type="submit" disabled={submitting}>
                                        {submitting ? 'Updating...' : 'Update Category'}
                                    </button>
                                    <button type="button" onClick={handleCancelEdit}>
                                        Cancel
                                    </button>
                                </form>
                            ) : (
                                <>
                                    <h3>{category.name}</h3>
                                    <p>{category.description}</p>
                                </>
                            )}

                            {editingId !== category._id && (
                                <>
                                    <button type="button" onClick={() => handleEdit(category)}>
                                        Edit
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => void handleDelete(category._id)}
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

export default Categories;
