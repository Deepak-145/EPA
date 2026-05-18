export default function Loader({ label = 'Loading…' }) {
  return (
    <div className="flex items-center justify-center p-8 text-slate-500">
      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-indigo-600 mr-3" />
      {label}
    </div>
  );
}
