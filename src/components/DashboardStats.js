'use client';
import { useEffect, useState } from 'react';
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

export default function DashboardStats() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch('/api/stats')
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then(setData)
      .catch(() => setError(true));
  }, []);

  if (error) return <p className="text-red-600">Could not load statistics.</p>;
  if (!data) return <p>Loading...</p>;

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Object.entries(data.cards).map(([label, value]) => (
          <div key={label} className="rounded-xl border border-slate-200 p-4">
            <p className="text-sm text-slate-500">{label}</p>
            <p className="text-2xl font-bold">{value}</p>
          </div>
        ))}
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {Object.entries(data.charts).map(([title, rows]) => (
          <div key={title} className="min-w-0 rounded-xl border border-slate-200 p-4">
            <h2 className="mb-3 font-semibold">{title}</h2>
            {rows.length === 0 ? <p className="text-slate-500">No data yet.</p> : (
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={rows}>
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#4f46e5" />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        ))}
      </div>
      {data.recent && (
        <div className="mt-8">
          <h2 className="mb-3 font-semibold">Recent purchases</h2>
          {data.recent.length === 0 && <p className="text-slate-500">No purchases yet.</p>}
          {data.recent.map((o) => <p key={o.id} className="border-b border-slate-200 py-2">{o.name} · ৳{o.total}</p>)}
        </div>
      )}
    </>
  );
}