import { useEffect, useState } from 'react';
import api from '../api/axios';
import Loader from '../components/Loader';
import EmployeeCard from '../components/EmployeeCard';

export default function Dashboard() {
  const [emps, setEmps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/employees').then(({ data }) => setEmps(data)).finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  const top = [...emps].sort((a, b) => b.performanceScore - a.performanceScore).slice(0, 3);
  const avgScore = emps.length ? Math.round(emps.reduce((s, e) => s + e.performanceScore, 0) / emps.length) : 0;
  const depts = new Set(emps.map((e) => e.department)).size;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Stat label="Total Employees" value={emps.length} />
        <Stat label="Average Score" value={avgScore} />
        <Stat label="Departments" value={depts} />
      </div>
      <section>
        <h2 className="text-lg font-semibold mb-3">Top performers</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {top.map((e) => <EmployeeCard key={e._id} emp={e} />)}
        </div>
      </section>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="bg-white p-5 rounded-xl shadow-sm border">
      <p className="text-slate-500 text-sm">{label}</p>
      <p className="text-3xl font-bold mt-1">{value}</p>
    </div>
  );
}
