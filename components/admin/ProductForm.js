'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Trash2, Plus, Upload } from 'lucide-react';

export default function ProductForm({ initialData = null }) {
    const router = useRouter();
    const [categories, setCategories] = useState([]);
    const [formData, setFormData] = useState({
        name: initialData?.name || '',
        description: initialData?.description || '',
        price: initialData?.price || 0,
        stock: initialData?.stock || 0,
        category: initialData?.category?._id || initialData?.category || '',
        images: initialData?.images || [], // Now array of strings
        colors: initialData?.colors || []
    });
    const [loading, setLoading] = useState(false);
    const [isUploading, setIsUploading] = useState(false);
    const [newColor, setNewColor] = useState({ name: '', hexCode: '#000000', priceAdjustment: 0 });

    useEffect(() => {
        fetch('/api/categories')
            .then(res => res.json())
            .then(data => setCategories(data))
            .catch(err => console.error(err));
    }, []);

    const handleFileUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setIsUploading(true);
        const data = new FormData();
        data.append('file', file);

        try {
            const res = await fetch('/api/upload', {
                method: 'POST',
                body: data,
            });
            const result = await res.json();
            if (result.url) {
                setFormData(prev => ({ ...prev, images: [...prev.images, result.url] }));
            } else {
                alert('Upload failed');
            }
        } catch (error) {
            console.error(error);
            alert('Upload Error');
        } finally {
            setIsUploading(false);
        }
    };

    const handleRemoveImage = (index) => {
        setFormData(prev => ({
            ...prev,
            images: prev.images.filter((_, i) => i !== index)
        }));
    };

    const handleAddColor = () => {
        if (!newColor.name) return;
        setFormData(prev => ({ ...prev, colors: [...prev.colors, newColor] }));
        setNewColor({ name: '', hexCode: '#000000', priceAdjustment: 0 });
    };

    const handleRemoveColor = (index) => {
        setFormData(prev => ({
            ...prev,
            colors: prev.colors.filter((_, i) => i !== index)
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const url = initialData ? `/api/products/${initialData._id}` : '/api/products';
            const method = initialData ? 'PUT' : 'POST';

            const res = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            if (res.ok) {
                router.refresh(); // Refresh server components
                router.push('/admin/products');
            } else {
                const err = await res.json();
                alert(`Failed to save: ${err.error}`);
            }
        } catch (error) {
            console.error(error);
            alert('Error saving product');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded-lg shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Product Name</label>
                    <input type="text" name="name" required value={formData.name} onChange={handleChange} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-brand-red focus:border-brand-red sm:text-sm p-2 border" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Category</label>
                    <select name="category" value={formData.category} onChange={handleChange} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-brand-red focus:border-brand-red sm:text-sm p-2 border">
                        <option value="">Select Category</option>
                        {categories.map(cat => (
                            <option key={cat._id} value={cat._id}>{cat.name}</option>
                        ))}
                    </select>
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700">Description</label>
                <textarea name="description" rows="3" value={formData.description} onChange={handleChange} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-brand-red focus:border-brand-red sm:text-sm p-2 border" />
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Base Price (DA)</label>
                    <input type="number" name="price" required value={formData.price} onChange={handleChange} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-brand-red focus:border-brand-red sm:text-sm p-2 border" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Stock</label>
                    <input type="number" name="stock" required value={formData.stock} onChange={handleChange} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-brand-red focus:border-brand-red sm:text-sm p-2 border" />
                </div>
            </div>

            {/* Image Upload Section */}
            <div>
                <label className="block text-sm font-medium text-gray-700">Product Images</label>
                <div className="mt-2 flex flex-col space-y-4">
                    <div className="flex flex-wrap gap-4">
                        {formData.images.map((url, idx) => (
                            <div key={idx} className="relative group w-24 h-24 border rounded-md overflow-hidden">
                                <img src={url} alt="Product" className="w-full h-full object-cover" />
                                <button
                                    type="button"
                                    onClick={() => handleRemoveImage(idx)}
                                    className="absolute inset-0 bg-black/50 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                    <Trash2 size={20} />
                                </button>
                            </div>
                        ))}
                        <label className="w-24 h-24 border-2 border-dashed border-gray-300 rounded-md flex flex-col items-center justify-center cursor-pointer hover:border-brand-red hover:bg-brand-red/5 transition-colors">
                            {isUploading ? <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-brand-red"></div> : (
                                <>
                                    <Upload size={24} className="text-gray-400" />
                                    <span className="text-xs text-gray-500 mt-1">Upload</span>
                                </>
                            )}
                            <input type="file" className="hidden" onChange={handleFileUpload} accept="image/*" disabled={isUploading} />
                        </label>
                    </div>
                </div>
            </div>

            {/* Colors Section */}
            <div className="border-t pt-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Product Colors</h3>
                <div className="space-y-4">
                    <div className="flex gap-4 items-end bg-gray-50 p-4 rounded-md">
                        <div>
                            <label className="block text-xs font-medium text-gray-500">Color Name</label>
                            <input type="text" value={newColor.name} onChange={(e) => setNewColor({ ...newColor, name: e.target.value })} placeholder="e.g. Gold" className="mt-1 block w-32 border-gray-300 rounded-md shadow-sm focus:ring-brand-red focus:border-brand-red sm:text-sm p-2 border" />
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-gray-500">Hex Code</label>
                            <div className="flex items-center gap-2">
                                <input type="color" value={newColor.hexCode} onChange={(e) => setNewColor({ ...newColor, hexCode: e.target.value })} className="h-9 w-9 p-0 border-0 rounded-md cursor-pointer" />
                                <span className="text-xs text-gray-500">{newColor.hexCode}</span>
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-gray-500">Extra Cost (DA)</label>
                            <input type="number" value={newColor.priceAdjustment} onChange={(e) => setNewColor({ ...newColor, priceAdjustment: Number(e.target.value) })} className="mt-1 block w-24 border-gray-300 rounded-md shadow-sm focus:ring-brand-red focus:border-brand-red sm:text-sm p-2 border" />
                        </div>
                        <button type="button" onClick={handleAddColor} className="bg-gray-200 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-300 flex items-center gap-1">
                            <Plus size={16} /> Add
                        </button>
                    </div>

                    {formData.colors.length > 0 && (
                        <ul className="divide-y divide-gray-200 border rounded-md">
                            {formData.colors.map((color, idx) => (
                                <li key={idx} className="p-3 flex justify-between items-center bg-white">
                                    <div className="flex items-center gap-3">
                                        <span className="w-6 h-6 rounded-full border border-gray-200 shadow-sm" style={{ backgroundColor: color.hexCode }}></span>
                                        <span className="font-medium">{color.name}</span>
                                        {color.priceAdjustment > 0 && <span className="text-sm text-green-600 font-medium">+ {color.priceAdjustment} DA</span>}
                                    </div>
                                    <button type="button" onClick={() => handleRemoveColor(idx)} className="text-red-500 hover:text-red-700">
                                        <Trash2 size={16} />
                                    </button>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>

            <button type="submit" disabled={loading} className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-brand-red hover:bg-brand-red/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-red disabled:bg-gray-400 transition-all">
                {loading ? 'Saving...' : (initialData ? 'Update Product' : 'Create Product')}
            </button>
        </form>
    )
}
