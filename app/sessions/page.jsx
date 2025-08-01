'use client';
import { useEffect, useState } from 'react';

export default function AllSessions() {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    async function fetchSessions() {
      try {
        const token = localStorage.getItem('authToken');
        if (!token) {
          setMessage('Authentication token missing.');
          setLoading(false);
          return;
        }

        const res = await fetch('/api/session', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!res.ok) throw new Error('Failed to fetch sessions');

        const data = await res.json();
        setSessions(data.payload.patients || []);
      } catch (err) {
        console.error(err);
        setMessage('Error fetching sessions');
      } finally {
        setLoading(false);
      }
    }

    fetchSessions();
  }, []);

  return (
    <div className="min-h-screen bg-black text-white p-4">
      <h1 className="text-2xl font-bold text-center mb-6">All Sessions</h1>

      {message && <p className="text-center text-red-400">{message}</p>}

      {loading ? (
        <p className="text-center text-gray-400">Loading...</p>
      ) : sessions.length === 0 ? (
        <p className="text-center text-gray-500">No sessions found</p>
      ) : (
        <div className="space-y-4">
          {sessions.map((s) => (
            <div
              key={s._id}
              className="bg-gray-900 rounded p-4 shadow-md flex flex-col sm:flex-row sm:justify-between sm:items-center"
            >
              <div>
                <p className="text-lg font-semibold">
                  {s.patient?.pname || 'Unknown Patient'}
                </p>
                <p className="text-sm text-gray-400">
                  Session: {s.sessionName || 'Unnamed'}
                </p>
                <p className="text-sm text-gray-400">
                  Last Taken: {s.lastTaken ? new Date(s.lastTaken).toLocaleDateString() : 'N/A'}
                </p>
                <p className="text-sm text-gray-400">
                  Next Date: {s.nextDate ? new Date(s.nextDate).toLocaleDateString() : 'N/A'}
                </p>
              </div>
              <div className="mt-2 sm:mt-0">
                <p className="text-green-400 text-sm">
                  Every {s.days} days
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
