import { useEffect, useState } from 'react';
import {
  getProducts, createProduct, updateProduct, deleteProduct,
  getCategories, getSubcategoriesByCategory
} from '../api/axios';
import Modal from '../components/Modal';
import { Plus, Pencil, Trash2, Package } from 'lucide-react';
import toast from 'react-hot-toast';

const INIT_FORM = {
  name: '', category: '', subcategory: '', price: '', stock: '',
  description: '', image: '', status: 'active',
};

export default function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState(INIT_FORM);
  const [submitting, setSubmitting] = useState(false);

  const fetchAll = async () => {
    try {
      const [proRes, catRes] = await Promise.all([getProducts(), getCategories()]);
      setProducts(proRes.data.data);
      setCategories(catRes.data.data);
    } catch (err) {
      toast.error('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAll(); }, []);

  const handleCategoryChange = async (categoryId) => {
    setForm((prev) => ({ ...prev, category: categoryId, subcategory: '' }));
    if (categoryId) {
      try {
        const res = await getSubcategoriesByCategory(categoryId);
        setSubcategories(res.data.data);
      } catch {
        setSubcategories([]);
      }
    } else {
      setSubcategories([]);
    }
  };

  const openCreate = () => {
    setEditItem(null);
    setForm(INIT_FORM);
    setSubcategories([]);
    setIsModalOpen(true);
  };

  const openEdit = async (item) => {
    setEditItem(item);
    setForm({
      name: item.name,
      category: item.category?._id || '',
      subcategory: item.subcategory?._id || '',
      price: item.price,
      stock: item.stock,
      description: item.description,
      image: item.image,
      status: item.status,
    });
    if (item.category?._id) {
      try {
        const res = await getSubcategoriesByCategory(item.category._id);
        setSubcategories(res.data.data);
      } catch {
        setSubcategories([]);
      }
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (editItem) {
        await updateProduct(editItem._id, form);
        toast.success('Product updated!');
      } else {
        await createProduct(form);
        toast.success('Product created!');
      }
      setIsModalOpen(false);
      fetchAll();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this product?')) return;
    try {
      await deleteProduct(id);
      toast.success('Product deleted!');
      fetchAll();
    } catch (err) {
      toast.error('Failed to delete');
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Products</h2>
          <p className="text-gray-500 text-sm mt-1">{products.length} total products</p>
        </div>
        <button onClick={openCreate} className="btn-primary flex items-center gap-2">
          <Plus size={16} /> Add Product
        </button>
      </div>

      <div className="card overflow-hidden p-0">
        {loading ? (
          <div className="flex justify-center py-16">
            <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <Package size={40} className="mx-auto mb-3 opacity-40" />
            <p>No products yet.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left py-3.5 px-5 text-gray-600 font-medium">#</th>
                  <th className="text-left py-3.5 px-5 text-gray-600 font-medium">Name</th>
                  <th className="text-left py-3.5 px-5 text-gray-600 font-medium">Category</th>
                  <th className="text-left py-3.5 px-5 text-gray-600 font-medium">Subcategory</th>
                  <th className="text-left py-3.5 px-5 text-gray-600 font-medium">Price</th>
                  <th className="text-left py-3.5 px-5 text-gray-600 font-medium">Stock</th>
                  <th className="text-left py-3.5 px-5 text-gray-600 font-medium">Status</th>
                  <th className="text-left py-3.5 px-5 text-gray-600 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((prod, idx) => (
                  <tr key={prod._id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3.5 px-5 text-gray-500">{idx + 1}</td>
                    <td className="py-3.5 px-5 font-medium text-gray-900">{prod.name}</td>
                    <td className="py-3.5 px-5">
                      <span className="px-2.5 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">
                        {prod.category?.name}
                      </span>
                    </td>
                    <td className="py-3.5 px-5">
                      <span className="px-2.5 py-1 bg-purple-50 text-purple-700 rounded-full text-xs font-medium">
                        {prod.subcategory?.name}
                      </span>
                    </td>
                    <td className="py-3.5 px-5 font-semibold text-gray-900">${prod.price}</td>
                    <td className="py-3.5 px-5">
                      <span className={`font-medium ${prod.stock < 10 ? 'text-red-600' : 'text-gray-700'}`}>
                        {prod.stock}
                      </span>
                    </td>
                    <td className="py-3.5 px-5">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                        prod.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {prod.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-5">
                      <div className="flex items-center gap-2">
                        <button onClick={() => openEdit(prod)} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                          <Pencil size={15} />
                        </button>
                        <button onClick={() => handleDelete(prod._id)} className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editItem ? 'Edit Product' : 'Add Product'}>
        <form onSubmit={handleSubmit} className="space-y-4 max-h-[70vh] overflow-y-auto pr-1">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
            <input
              type="text"
              className="input-field"
              placeholder="e.g. iPhone 15 Pro"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
              <select
                className="input-field"
                value={form.category}
                onChange={(e) => handleCategoryChange(e.target.value)}
                required
              >
                <option value="">Select Category</option>
                {categories.map((cat) => (
                  <option key={cat._id} value={cat._id}>{cat.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Subcategory *</label>
              <select
                className="input-field"
                value={form.subcategory}
                onChange={(e) => setForm({ ...form, subcategory: e.target.value })}
                required
                disabled={!form.category}
              >
                <option value="">Select Subcategory</option>
                {subcategories.map((sub) => (
                  <option key={sub._id} value={sub._id}>{sub.name}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Price *</label>
              <input
                type="number"
                className="input-field"
                placeholder="0.00"
                min="0"
                step="0.01"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Stock</label>
              <input
                type="number"
                className="input-field"
                placeholder="0"
                min="0"
                value={form.stock}
                onChange={(e) => setForm({ ...form, stock: e.target.value })}
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
            <input
              type="text"
              className="input-field"
              placeholder="https://..."
              value={form.image}
              onChange={(e) => setForm({ ...form, image: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              className="input-field resize-none"
              rows={3}
              placeholder="Product description..."
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
            <select
              className="input-field"
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="submit" className="btn-primary flex-1" disabled={submitting}>
              {submitting ? 'Saving...' : editItem ? 'Update' : 'Create'}
            </button>
            <button type="button" className="btn-secondary flex-1" onClick={() => setIsModalOpen(false)}>
              Cancel
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}