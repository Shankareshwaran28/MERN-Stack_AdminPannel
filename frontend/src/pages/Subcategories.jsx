import { useEffect, useState } from 'react';
import {
  getSubcategories, createSubcategory, updateSubcategory,
  deleteSubcategory, getCategories
} from '../api/axios';
import Modal from '../components/Modal';
import { Plus, Pencil, Trash2, FolderTree } from 'lucide-react';
import toast from 'react-hot-toast';

const INIT_FORM = { name: '', category: '', description: '', status: 'active' };

export default function Subcategories() {
  const [subcategories, setSubcategories] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState(INIT_FORM);
  const [submitting, setSubmitting] = useState(false);

  const fetchAll = async () => {
    try {
      const [subRes, catRes] = await Promise.all([getSubcategories(), getCategories()]);
      setSubcategories(subRes.data.data);
      setCategories(catRes.data.data);
    } catch (err) {
      toast.error('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAll(); }, []);

  const openCreate = () => {
    setEditItem(null);
    setForm(INIT_FORM);
    setIsModalOpen(true);
  };

  const openEdit = (item) => {
    setEditItem(item);
    setForm({
      name: item.name,
      category: item.category?._id || '',
      description: item.description,
      status: item.status,
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (editItem) {
        await updateSubcategory(editItem._id, form);
        toast.success('Subcategory updated!');
      } else {
        await createSubcategory(form);
        toast.success('Subcategory created!');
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
    if (!confirm('Delete this subcategory?')) return;
    try {
      await deleteSubcategory(id);
      toast.success('Subcategory deleted!');
      fetchAll();
    } catch (err) {
      toast.error('Failed to delete');
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Subcategories</h2>
          <p className="text-gray-500 text-sm mt-1">{subcategories.length} total subcategories</p>
        </div>
        <button onClick={openCreate} className="btn-primary flex items-center gap-2">
          <Plus size={16} /> Add Subcategory
        </button>
      </div>

      <div className="card overflow-hidden p-0">
        {loading ? (
          <div className="flex justify-center py-16">
            <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : subcategories.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <FolderTree size={40} className="mx-auto mb-3 opacity-40" />
            <p>No subcategories yet.</p>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left py-3.5 px-5 text-gray-600 font-medium">#</th>
                <th className="text-left py-3.5 px-5 text-gray-600 font-medium">Name</th>
                <th className="text-left py-3.5 px-5 text-gray-600 font-medium">Category</th>
                <th className="text-left py-3.5 px-5 text-gray-600 font-medium">Description</th>
                <th className="text-left py-3.5 px-5 text-gray-600 font-medium">Status</th>
                <th className="text-left py-3.5 px-5 text-gray-600 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {subcategories.map((sub, idx) => (
                <tr key={sub._id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3.5 px-5 text-gray-500">{idx + 1}</td>
                  <td className="py-3.5 px-5 font-medium text-gray-900">{sub.name}</td>
                  <td className="py-3.5 px-5">
                    <span className="px-2.5 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">
                      {sub.category?.name}
                    </span>
                  </td>
                  <td className="py-3.5 px-5 text-gray-500 max-w-xs truncate">{sub.description || '—'}</td>
                  <td className="py-3.5 px-5">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                      sub.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {sub.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-5">
                    <div className="flex items-center gap-2">
                      <button onClick={() => openEdit(sub)} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                        <Pencil size={15} />
                      </button>
                      <button onClick={() => handleDelete(sub._id)} className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editItem ? 'Edit Subcategory' : 'Add Subcategory'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
            <input
              type="text"
              className="input-field"
              placeholder="e.g. Smartphones"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
            <select
              className="input-field"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              required
            >
              <option value="">Select Category</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat._id}>{cat.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              className="input-field resize-none"
              rows={3}
              placeholder="Short description..."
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