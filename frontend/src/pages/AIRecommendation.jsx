import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../api/axios';
import Loader from '../components/Loader';

export default function AIRecommendation() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.post('/ai/recommend', { employeeId: id })
      .then(({ data }) => setData(data))
      .catch((err) => toast.error(err.response?.data?.message || 'AI request failed'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Loader label="Generating AI recommendation…" />;
  if (!data) return <p>Could not generate recommendation.</p>;

  const r = data.recommendation || {};
  return (
    <div className="max-w-2xl mx-auto space-y-4">
      <h1 className="text-2xl font-bold">AI Recommendation — {data.employee.name}</h1>
      <Card title="Promotion">{format(r.promotion)}</Card>
      <Card title="Training suggestions">
        {Array.isArray(r.training) ? (
          <ul className="list-disc pl-5">{r.training.map((t, i) => <li key={i}>{t}</li>)}</ul>
        ) : format(r.training)}
      </Card>
      <Card title="Improvement feedback">{format(r.feedback)}</Card>
      <Card title="Overall ranking">{format(r.ranking)}</Card>
      {r.raw && <Card title="Raw response"><pre className="whitespace-pre-wrap text-xs">{r.raw}</pre></Card>}
    </div>
  );
}

function Card({ title, children }) {
  return (
    <div className="bg-white p-5 rounded-xl shadow-sm border">
      <h3 className="font-semibold mb-2">{title}</h3>
      <div className="text-slate-700 text-sm">{children}</div>
    </div>
  );
}
function format(v) {
  if (v == null) return '—';
  if (typeof v === 'object') return <pre className="whitespace-pre-wrap text-xs">{JSON.stringify(v, null, 2)}</pre>;
  return String(v);
}
