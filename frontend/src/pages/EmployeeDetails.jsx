import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../api/axios';
import Loader from '../components/Loader';
import { useAuth } from '../context/AuthContext';

export default function EmployeeDetails() {
  const { id } = useParams();
  const [emp, setEmp] = useState(null);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => { api.get(`/employees/${id}`).then(({ data }) => setEmp(data)); }, [id]);

  if (!emp) return <Loader />;

  const remove = async () => {
    if (!confirm('Delete this employee?')) return;
    try {
      await api.delete(`/employees/${id}`);
      toast.success('Deleted');
      navigate('/employees');
    } catch (err) { toast.error(err.response?.data?.message || 'Failed'); }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded-xl shadow border space-y-3">
      <h1 className="text-2xl font-bold">{emp.name}</h1>
      <p className="text-slate-500">{emp.email}</p>
      <div className="grid grid-cols-2 gap-3 text-sm">
        <Info label="Department" value={emp.department} />
        <Info label="Experience" value={`${emp.experience} years`} />
        <Info label="Performance" value={emp.performanceScore} />
        <Info label="Skills" value={emp.skills.join(', ') || '—'} />
      </div>
      {user.role === 'admin' && (
        <div className="flex flex-wrap gap-2 pt-4">
          <Link to={`/employees/${id}/edit`} className="px-4 py-2 rounded bg-slate-900 text-white">Edit</Link>
          <Link to={`/employees/${id}/ai`} className="px-4 py-2 rounded bg-indigo-600 text-white">AI Recommendation</Link>
          <button onClick={remove} className="px-4 py-2 rounded bg-red-600 text-white">Delete</button>
        </div>
      )}
    </div>
  );
}

function Info({ label, value }) {
  return (
    <div className="p-3 bg-slate-50 rounded">
      <p className="text-xs text-slate-500">{label}</p>
      <p className="font-medium">{value}</p>
    </div>
  );
}
