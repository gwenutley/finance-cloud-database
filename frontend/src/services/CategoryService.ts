import type { Category } from '../types/Category';

export async function getCategories(userId: string): Promise<Category[]> {
    const response = await fetch(
        `http://localhost:5000/api/categories/user/${userId}`
    );

    if (!response.ok) {
        throw new Error('Failed to fetch categories');
    }

    const data: Category[] = await response.json();
    return data;
}

// Connect categories to the backend
type NewCategory = Pick<
    Category,
    'userId' | 'name' | 'description'
>;

export async function addCategory(category: NewCategory): Promise<Category> {
    const response = await fetch('http://localhost:5000/api/categories', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(category)
    });

    if (!response.ok) {
        throw new Error('Failed to add category');
    }

    const data: Category = await response.json();
    return data;
}

// Delete a category.
export async function deleteCategory(id: string): Promise<void> {
    const response = await fetch(`http://localhost:5000/api/categories/${id}`, {
        method: 'DELETE'
    });

    if (!response.ok) {
        throw new Error('Failed to delete category');
    }
}

// Update a category.
type UpdatedCategory = Pick<
    Category,
    'name' | 'description'
>;

export async function updateCategory(id: string, category: UpdatedCategory): Promise<Category> {
    const response = await fetch(`http://localhost:5000/api/categories/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(category)
    });

    if(!response.ok) {
        throw new Error('Failed to update category');
    }

    const data: Category = await response.json();
    return data;
}
