'use client';

import { useState, useEffect } from 'react';
import { Plus, Trash2 } from 'lucide-react';

export default function AdminCategories() {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [newCatName, setNewCatName] = useState('');

    useEffect(() => {
        fetch('/api/categories')
            .then(res => res.json())
            .then(data => setCategories(data))
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    const handleAdd = async (e) => {
        e.preventDefault();
        if (!newCatName) return;

        try {
            const res = await fetch('/api/categories', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name: newCatName, slug: newCatName.toLowerCase() })
            });
            if (res.ok) {
                const newCat = await res.json();
                setCategories([...categories, newCat]);
                setNewCatName('');
            } else {
                alert('Failed to add');
            }
        } catch (err) {
            console.error(err);
        }
    };

    const handleDelete = async (id) => {
        if (!confirm('Are you sure? This might affect products using this category.')) return;
        try {
            const res = await fetch(`/api/categories/${id}`, { method: 'DELETE' });
            if (res.ok) {
                setCategories(categories.filter(c => c._id !== id));
            } else {
                alert('Failed to delete');
            }
        } catch (err) {
            console.error(err);
        }
    }

    if (loading) return <div className="p-8">Loading...</div>;

    return (
        <div>
            <h1 className="text-2xl font-bold mb-6 text-gray-800">Categories</h1>

            <form onSubmit={handleAdd} className="mb-8 flex gap-4">
                <input
                    type="text"
                    value={newCatName}
                    onChange={(e) => setNewCatName(e.target.value)}
                    placeholder="New Category Name"
                    className="border border-gray-300 rounded-md px-4 py-2 w-64 focus:ring-brand-red focus:border-brand-red"
                />
                <button type="submit" className="bg-brand-red text-white px-4 py-2 rounded-md hover:bg-brand-red/90 flex items-center gap-2">
                    <Plus size={18} /> Add
                </button>
            </form>

            <div className="bg-white shadow-sm rounded-lg border border-gray-200 overflow-hidden max-w-2xl">
                <ul className="divide-y divide-gray-200">
                    {categories.map(cat => (
                        <li key={cat._id} className="px-6 py-4 flex justify-between items-center group">
                            <div>
                                <span className="text-gray-900 font-medium block">{cat.name}</span>
                                <span className="text-gray-500 text-sm block">{cat.slug}</span>
                            </div>
                            <button onClick={() => handleDelete(cat._id)} className="text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                                <Trash2 size={18} />
                            </button>
                        </li>
                    ))}
                    {categories.length === 0 && <li className="px-6 py-4 text-gray-500 text-center">No categories found.</li>}
                </ul>
            </div>
        </div>
    );
}
