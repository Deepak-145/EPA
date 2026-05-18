import { useEffect, useState } from 'react';
import api from '../api/axios';
import Loader from '../components/Loader';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from 'recharts';

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];

export default function Analytics() {
  const [emps, setEmps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/employees').then(({ data }) => setEmps(data)).finally(() => setLoading(false));
  }, []);
  if (loading) return <Loader />;

  const byDept = Object.values(
    emps.reduce((acc, e) => {
      acc[e.department] = acc[e.department] || { name: e.department, count: 0 };
      acc[e.department].count++;
      return acc;
    }, {})
  );
  const ranking = [...emps]
    .sort((a, b) => b.performanceScore - a.performanceScore)
    .slice(0, 8)
    .map((e) => ({ name: e.name, score: e.performanceScore }));
  const skillMap = {};
  emps.forEach((e) => e.skills.forEach((s) => (skillMap[s] = (skillMap[s] || 0) + 1)));
  const skills = Object.entries(skillMap).map(([name, value]) => ({ name, value }));
  const expBuckets = [
    { name: '0-2y', value: emps.filter((e) => e.experience <= 2).length },
    { name: '3-5y', value: emps.filter((e) => e.experience > 2 && e.experience <= 5).length },
    { name: '6-10y', value: emps.filter((e) => e.experience > 5 && e.experience <= 10).length },
    { name: '10+y', value: emps.filter((e) => e.experience > 10).length },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Analytics</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Chart title="Performance ranking (top 8)">
          <BarChart data={ranking}>
            <XAxis dataKey="name" hide />
            <YAxis /><Tooltip />
            <Bar dataKey="score" fill="#6366f1" />
          </BarChart>
        </Chart>
        <Chart title="Department-wise count">
          <BarChart data={byDept}>
            <XAxis dataKey="name" /><YAxis /><Tooltip />
            <Bar dataKey="count" fill="#10b981" />
          </BarChart>
        </Chart>
        <Chart title="Skill distribution">
          <PieChart>
            <Pie data={skills} dataKey="value" nameKey="name" outerRadius={100} label>
              {skills.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
            </Pie>
            <Legend /><Tooltip />
          </PieChart>
        </Chart>
        <Chart title="Experience buckets">
          <BarChart data={expBuckets}>
            <XAxis dataKey="name" /><YAxis /><Tooltip />
            <Bar dataKey="value" fill="#f59e0b" />
          </BarChart>
        </Chart>
      </div>
    </div>
  );
}

function Chart({ title, children }) {
  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border h-80">
      <h3 className="font-semibold mb-2">{title}</h3>
      <ResponsiveContainer width="100%" height="90%">{children}</ResponsiveContainer>
    </div>
  );
}
