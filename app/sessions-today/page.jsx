'use client';
import { useEffect, useState } from 'react';

export default function TodaysSessions() {
  const [data, setData] = useState([]);
  const [todayStr, setTodayStr] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (!token) {
      window.location.href = '/sign-in';
      return;
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    setTodayStr(today.toISOString());

    async function fetchData() {
      try {
        const res = await fetch('/api/session', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const json = await res.json();
        const all = json.payload.patients || [];

        const filtered = all.filter((session) => {
          const next = new Date(session.nextDate);
          next.setHours(0, 0, 0, 0);
          return next.getTime() === today.getTime();
        });

        setData(filtered);
      } catch (err) {
        console.error(err);
      }
    }

    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-black text-white p-4">
      <h1 className="text-3xl font-bold mb-6 text-center text-white">Today's Therapy Sessions</h1>

      {data.length === 0 ? (
        <p className="text-center text-gray-400">No sessions scheduled for today.</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {data.map((session) => (
            <div
              key={session._id}
              className="bg-gradient-to-br from-gray-800 to-gray-900 p-5 rounded-xl shadow-lg hover:shadow-xl transition"
            >
              <p className="text-lg font-semibold mb-1">
                Patient: <span className="text-white">{session.patient?.pname || 'N/A'}</span>
              </p>

              <p className="mb-1">
                Phone:{' '}
                {session.patient?.phone ? (
                  <a href={`tel:${session.patient.phone}`} className="text-blue-400 hover:underline">
                    {session.patient.phone}
                  </a>
                ) : (
                  'N/A'
                )}
              </p>

              <p className="mb-1">
                Session: <span className="text-gray-200">{session.session}</span>
              </p>

              <p className="mb-1">
                Last Attended:{' '}
                <span className="text-gray-300">
                  {new Date(session.lastTaken).toLocaleDateString()}
                </span>
              </p>

              <p>
                Next Date:{' '}
                <span className="text-green-400">
                  {new Date(session.nextDate).toLocaleDateString()}
                </span>
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
