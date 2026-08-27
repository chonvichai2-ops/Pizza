import { useState } from 'react';

const emptyValues = {
  service: { name: '', category: '', description: '', price: '', image: '' },
  product: { name: '', category: '', description: '', price: '', image: '', inStock: true },
};

const serviceCategories = ['Restaurant', 'Delivery', 'Events', 'Classes', 'Takeaway'];
const productCategories = ['Classic', 'Meat', 'Signature', 'Veggie', 'Sides', 'Dessert', 'Drinks'];

/**
 * Add / edit form for a service or a product.
 * Props: type ('service' | 'product'), initial (object or null), onSubmit(data), onClose().
 */
export default function ItemForm({ type, initial, onSubmit, onClose }) {
  const [form, setForm] = useState(() => {
    const base = initial ? { ...initial } : { ...emptyValues[type] };
    return { ...base, price: base.price != null ? String(base.price) : '' };
  });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    const { name, value, type: inputType, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: inputType === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return setError('Name is required.');
    if (!form.category.trim()) return setError('Category is required.');

    setSaving(true);
    setError('');
    try {
      await onSubmit({
        name: form.name.trim(),
        category: form.category.trim(),
        description: form.description.trim(),
        price: form.price === '' || form.price == null ? 0 : Number(form.price),
        image: form.image.trim(),
        ...(type === 'product' ? { inStock: form.inStock } : {}),
      });
      onClose();
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
      setSaving(false);
    }
  };

  const categoryList = type === 'service' ? serviceCategories : productCategories;

  return (
    <form className="form" onSubmit={handleSubmit}>
      <label className="form-field">
        <span>Name *</span>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder={`e.g. ${type === 'service' ? 'Fast Delivery' : 'Pepperoni'}`}
        />
      </label>

      <div className="form-row">
        <label className="form-field">
          <span>Category *</span>
          <input
            name="category"
            value={form.category}
            onChange={handleChange}
            placeholder="e.g. Classic"
            list={`${type}-categories`}
          />
        </label>
        <label className="form-field">
          <span>Price (USD)</span>
          <input
            name="price"
            type="number"
            min="0"
            step="0.01"
            value={form.price}
            onChange={handleChange}
            placeholder="0.00"
          />
        </label>
      </div>
      <datalist id={`${type}-categories`}>
        {categoryList.map((c) => (
          <option key={c} value={c} />
        ))}
      </datalist>

      <label className="form-field">
        <span>Description</span>
        <textarea
          name="description"
          rows="3"
          value={form.description}
          onChange={handleChange}
          placeholder="Short description…"
        />
      </label>

      <label className="form-field">
        <span>Image URL (optional)</span>
        <input
          name="image"
          value={form.image}
          onChange={handleChange}
          placeholder="https://…"
        />
      </label>

      {type === 'product' && (
        <label className="form-check">
          <input type="checkbox" name="inStock" checked={form.inStock} onChange={handleChange} />
          <span>In stock</span>
        </label>
      )}

      {error && <p className="alert alert-error">{error}</p>}

      <div className="modal-actions">
        <button type="button" className="btn btn-ghost" onClick={onClose}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary" disabled={saving}>
          {saving ? 'Saving…' : initial ? 'Save changes' : 'Create'}
        </button>
      </div>
    </form>
  );
}
