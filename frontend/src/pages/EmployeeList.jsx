import { useEffect, useState } from 'react';
import api from '../api/axios';
import EmployeeCard from '../components/EmployeeCard';
import Loader from '../components/Loader';

export default function EmployeeList() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ name: '', department: '', minScore: '', sort: '' });

  const load = async () => {
    setLoading(true);
    const params = Object.fromEntries(Object.entries(filters).filter(([, v]) => v));
    const { data } = await api.get('/employees/search', { params });
    setList(data);
    setLoading(false);
  };

  useEffect(() => { load(); /* eslint-disable-next-line */ }, []);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Employees</h1>
      <div className="bg-white p-4 rounded-xl shadow-sm border grid grid-cols-1 md:grid-cols-5 gap-3">
        <input className="border p-2 rounded" placeholder="Name"
          value={filters.name} onChange={(e) => setFilters({ ...filters, name: e.target.value })} />
        <input className="border p-2 rounded" placeholder="Department"
          value={filters.department} onChange={(e) => setFilters({ ...filters, department: e.target.value })} />
        <input className="border p-2 rounded" placeholder="Min score" type="number"
          value={filters.minScore} onChange={(e) => setFilters({ ...filters, minScore: e.target.value })} />
        <select className="border p-2 rounded" value={filters.sort}
          onChange={(e) => setFilters({ ...filters, sort: e.target.value })}>
          <option value="">Sort</option>
          <option value="score_desc">Score: high → low</option>
          <option value="score_asc">Score: low → high</option>
          <option value="exp_desc">Experience: high → low</option>
          <option value="name_asc">Name: A → Z</option>
        </select>
        <button onClick={load} className="bg-indigo-600 text-white rounded px-4 hover:bg-indigo-700">Apply</button>
      </div>
      {loading ? <Loader /> : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {list.map((e) => <EmployeeCard key={e._id} emp={e} />)}
          {!list.length && <p className="text-slate-500">No employees found.</p>}
        </div>
      )}
    </div>
  );
}
