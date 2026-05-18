import { Link } from 'react-router-dom';

export default function EmployeeCard({ emp }) {
  return (
    <Link
      to={`/employees/${emp._id}`}
      className="block bg-white rounded-xl shadow-sm hover:shadow-md transition p-4 border"
    >
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-slate-900">{emp.name}</h3>
        <span className="text-xs px-2 py-1 rounded bg-indigo-50 text-indigo-700">
          {emp.department}
        </span>
      </div>
      <p className="text-sm text-slate-500">{emp.email}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {emp.skills?.slice(0, 4).map((s) => (
          <span key={s} className="text-xs bg-slate-100 px-2 py-1 rounded">{s}</span>
        ))}
      </div>
      <div className="mt-3 flex justify-between text-sm">
        <span>Score: <b>{emp.performanceScore}</b></span>
        <span>Exp: <b>{emp.experience}y</b></span>
      </div>
    </Link>
  );
}
