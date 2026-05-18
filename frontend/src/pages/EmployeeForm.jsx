import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../api/axios';

const blank = { name: '', email: '', department: '', skills: '', performanceScore: '', experience: '' };

export default function EmployeeForm() {
  const { id } = useParams();
  const editing = Boolean(id);
  const [form, setForm] = useState(blank);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!editing) return;
    api.get(`/employees/${id}`).then(({ data }) =>
      setForm({ ...data, skills: data.skills.join(', ') })
    );
  }, [id, editing]);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const payload = {
      ...form,
      skills: form.skills.split(',').map((s) => s.trim()).filter(Boolean),
      performanceScore: Number(form.performanceScore),
      experience: Number(form.experience),
    };
    try {
      if (editing) await api.put(`/employees/${id}`, payload);
      else await api.post('/employees', payload);
      toast.success(editing ? 'Updated' : 'Created');
      navigate('/employees');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Save failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow border">
      <h1 className="text-2xl font-bold mb-4">{editing ? 'Edit' : 'New'} Employee</h1>
      <form onSubmit={submit} className="space-y-3">
        {['name', 'email', 'department'].map((f) => (
          <input key={f} className="w-full border p-2 rounded" placeholder={f}
            value={form[f]} onChange={(e) => setForm({ ...form, [f]: e.target.value })} required />
        ))}
        <input className="w-full border p-2 rounded" placeholder="Skills (comma separated)"
          value={form.skills} onChange={(e) => setForm({ ...form, skills: e.target.value })} />
        <input className="w-full border p-2 rounded" type="number" min="0" max="100" placeholder="Performance score (0-100)"
          value={form.performanceScore} onChange={(e) => setForm({ ...form, performanceScore: e.target.value })} required />
        <input className="w-full border p-2 rounded" type="number" min="0" placeholder="Years of experience"
          value={form.experience} onChange={(e) => setForm({ ...form, experience: e.target.value })} required />
        <button disabled={loading} className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 disabled:opacity-60">
          {loading ? 'Saving…' : 'Save'}
        </button>
      </form>
    </div>
  );
}
