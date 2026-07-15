import React, { useState } from 'react';
import Button from '../../components/Button';

export default function RoomForm({ form, setForm, onSubmit, submitLabel = 'Save Room', disabled = false }) {
    const [errors, setErrors] = useState({});

    const validate = () => {
        const next = {};
        if (!form.name?.trim()) next.name = 'This field is required.';
        if (!form.price || Number(form.price) <= 0) next.price = 'Please enter a valid price.';
        if (!form.capacity || Number(form.capacity) < 1) next.capacity = 'Please enter a valid capacity.';
        if (!form.image?.trim()) next.image = 'This field is required.';
        if (!form.description?.trim()) next.description = 'This field is required.';

        setErrors(next);
        return Object.keys(next).length === 0;
    };

    const handleFormSubmit = (e) => {
        e.preventDefault();
        if (!validate()) return;
        onSubmit(e);
    };

    const handleChange = (e) => {
        setForm((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
        if (errors[e.target.name]) {
            setErrors((err) => ({ ...err, [e.target.name]: '' }));
        }
    };

    return (
        <form onSubmit={handleFormSubmit} noValidate className="space-y-8 bg-white border border-ivory-300 p-6 sm:p-8 rounded-3xl shadow-soft">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-xs font-semibold text-ink-700 uppercase tracking-widest mb-2">
                        Room Name
                    </label>
                    <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="e.g. Ocean View Suite"
                        className={`w-full bg-ivory-50 border rounded-xl px-4 py-3 text-sm focus:border-gold-500 outline-none transition-colors text-ink-950 placeholder:text-ink-700/50 ${errors.name ? 'border-clay-500' : 'border-ivory-300'
                            }`}
                    />
                    {errors.name && <p className="mt-1.5 text-xs text-clay-600">{errors.name}</p>}
                </div>

                <div>
                    <label className="block text-xs font-semibold text-ink-700 uppercase tracking-widest mb-2">
                        Room Type
                    </label>
                    <select
                        name="type"
                        value={form.type}
                        onChange={handleChange}
                        className="w-full bg-ivory-50 border border-ivory-300 rounded-xl px-4 py-3 text-sm focus:border-gold-500 outline-none transition-colors text-ink-950 cursor-pointer"
                    >
                        <option value="Standard">Standard</option>
                        <option value="Deluxe">Deluxe</option>
                        <option value="Suite">Suite</option>
                        <option value="Villa">Villa</option>
                    </select>
                </div>

                <div>
                    <label className="block text-xs font-semibold text-ink-700 uppercase tracking-widest mb-2">
                        Price per Night ($)
                    </label>
                    <input
                        type="number"
                        min="0"
                        name="price"
                        value={form.price}
                        onChange={handleChange}
                        placeholder="e.g. 299"
                        className={`w-full bg-ivory-50 border rounded-xl px-4 py-3 text-sm focus:border-gold-500 outline-none transition-colors text-ink-950 placeholder:text-ink-700/50 ${errors.price ? 'border-clay-500' : 'border-ivory-300'
                            }`}
                    />
                    {errors.price && <p className="mt-1.5 text-xs text-clay-600">{errors.price}</p>}
                </div>

                <div>
                    <label className="block text-xs font-semibold text-ink-700 uppercase tracking-widest mb-2">
                        Capacity (Guests)
                    </label>
                    <input
                        type="number"
                        min="1"
                        name="capacity"
                        value={form.capacity}
                        onChange={handleChange}
                        placeholder="e.g. 2"
                        className={`w-full bg-ivory-50 border rounded-xl px-4 py-3 text-sm focus:border-gold-500 outline-none transition-colors text-ink-950 placeholder:text-ink-700/50 ${errors.capacity ? 'border-clay-500' : 'border-ivory-300'
                            }`}
                    />
                    {errors.capacity && <p className="mt-1.5 text-xs text-clay-600">{errors.capacity}</p>}
                </div>

                <div className="md:col-span-2">
                    <label className="block text-xs font-semibold text-ink-700 uppercase tracking-widest mb-2">
                        Primary Image URL
                    </label>
                    <input
                        type="url"
                        name="image"
                        value={form.image}
                        onChange={handleChange}
                        placeholder="https://images.unsplash.com/photo-..."
                        className={`w-full bg-ivory-50 border rounded-xl px-4 py-3 text-sm focus:border-gold-500 outline-none transition-colors text-ink-950 placeholder:text-ink-700/50 ${errors.image ? 'border-clay-500' : 'border-ivory-300'
                            }`}
                    />
                    {errors.image && <p className="mt-1.5 text-xs text-clay-600">{errors.image}</p>}
                </div>

                <div className="md:col-span-2">
                    <label className="block text-xs font-semibold text-ink-700 uppercase tracking-widest mb-2">
                        Description
                    </label>
                    <textarea
                        name="description"
                        value={form.description}
                        onChange={handleChange}
                        rows="5"
                        placeholder="Describe the room, atmosphere, and special features..."
                        className={`w-full bg-ivory-50 border rounded-xl px-4 py-3 text-sm focus:border-gold-500 outline-none transition-colors resize-none text-ink-950 placeholder:text-ink-700/50 ${errors.description ? 'border-clay-500' : 'border-ivory-300'
                            }`}
                    />
                    {errors.description && <p className="mt-1.5 text-xs text-clay-600">{errors.description}</p>}
                </div>
            </div>

            <div className="flex items-center justify-end pt-4 border-t border-ivory-300/60 mt-4">
                <Button type="submit" variant="gold" size="lg" disabled={disabled}>
                    {submitLabel}
                </Button>
            </div>
        </form>
    );
}
