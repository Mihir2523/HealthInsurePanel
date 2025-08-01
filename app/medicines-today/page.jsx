'use client';
import { useEffect, useState } from 'react';

export default function TodaysMedicines() {
  const [data, setData] = useState([]);
  const [todayStr, setTodayStr] = useState('');

  useEffect(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    setTodayStr(today.toISOString());

    async function fetchData() {
      try {
        const token = localStorage.getItem('authToken');
        const res = await fetch('/api/medicine', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const json = await res.json();
        const all = json.payload.patients || [];

        const filtered = all.filter((med) => {
          const next = new Date(med.nextDate);
          next.setHours(0, 0, 0, 0);
          return next.getTime() === today.getTime();
        });

        setData(filtered);
      } catch (err) {
        console.error('Failed to fetch medicine data:', err);
      }
    }

    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-black text-white p-4">
      <h1 className="text-2xl font-bold mb-6 text-center">Today's Medicine Renewals</h1>

      {data.length === 0 ? (
        <p className="text-center text-gray-400">No medicines to renew today.</p>
      ) : (
        <div className="space-y-6">
          {data.map((med) => (
            <div
              key={med._id}
              className="bg-gray-900 p-5 rounded-xl shadow-lg border border-gray-700 hover:border-gray-500 transition-all"
            >
              <h2 className="text-lg font-semibold mb-2 text-white">
                {med.patient?.pname || 'Unknown Patient'}
              </h2>

              <p className="text-sm text-gray-300 mb-1">
                <span className="text-gray-400">Phone:</span>{' '}
                <a href={`tel:${med.patient?.phone}`} className="text-blue-400 underline">
                  {med.patient?.phone || 'N/A'}
                </a>
              </p>

              <p className="text-sm text-gray-300 mb-1">
                <span className="text-gray-400">Medicine(s):</span>{' '}
                {med.medicine.join(', ')}
              </p>

              <p className="text-sm text-gray-300 mb-1">
                <span className="text-gray-400">Last Taken:</span>{' '}
                {new Date(med.lastTaken).toLocaleDateString()}
              </p>

              <p className="text-sm text-gray-300">
                <span className="text-gray-400">Next Date:</span>{' '}
                {new Date(med.nextDate).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
