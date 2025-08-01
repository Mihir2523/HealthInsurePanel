'use client';
import { useEffect, useState } from 'react';

export default function CreateSession() {
  const [patients, setPatients] = useState([]);
  const [patientId, setPatientId] = useState('');
  const [sessionName, setSessionName] = useState('');
  const [lastTaken, setLastTaken] = useState('');
  const [days, setDays] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const token = typeof window !== 'undefined' ? localStorage.getItem('authToken') : null;

  useEffect(() => {
    async function fetchPatients() {
      try {
        const res = await fetch('/api/patient', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const data = await res.json();
        setPatients(data.payload.patients || []);
      } catch (err) {
        console.error(err);
      }
    }
    if (token) fetchPatients();
  }, [token]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!patientId || !lastTaken || !days || !sessionName) return;

    const body = {
      patient: patientId,
      sessionName,
      lastTaken: new Date(lastTaken),
      days: Number(days),
      nextDate: new Date(new Date(lastTaken).getTime() + Number(days) * 24 * 60 * 60 * 1000),
    };

    try {
      setLoading(true);
      const res = await fetch('/api/session', {
        method: 'POST',
        body: JSON.stringify(body),
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.ok) {
        setMessage('Session created successfully');
        setPatientId('');
        setLastTaken('');
        setDays('');
        setSessionName('');
      } else {
        setMessage('Failed to create session');
      }
    } catch (e) {
      setMessage('Error occurred while creating session');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-4">
      <h1 className="text-2xl font-bold text-center mb-6">Create Session</h1>

      <form
        onSubmit={handleSubmit}
        className="bg-gray-900 p-4 rounded-md max-w-lg mx-auto space-y-4"
      >
        <select
          value={patientId}
          onChange={(e) => setPatientId(e.target.value)}
          className="w-full p-2 bg-gray-800 rounded text-white"
        >
          <option value="">Select Patient</option>
          {patients.map((p) => (
            <option key={p._id} value={p._id}>
              {p.pname} - {p.phone}
            </option>
          ))}
        </select>

        <input
          type="text"
          placeholder="Session Name"
          value={sessionName}
          onChange={(e) => setSessionName(e.target.value)}
          className="w-full p-2 bg-gray-800 rounded"
        />

        <input
          type="date"
          value={lastTaken}
          onChange={(e) => setLastTaken(e.target.value)}
          className="w-full p-2 bg-gray-800 rounded"
        />

        <input
          type="number"
          placeholder="Number of Days"
          value={days}
          onChange={(e) => setDays(e.target.value)}
          className="w-full p-2 bg-gray-800 rounded"
        />

        <button
          type="submit"
          className="w-full bg-green-600 hover:bg-green-700 transition p-2 rounded"
          disabled={loading}
        >
          {loading ? 'Creating...' : 'Create Session'}
        </button>

        {message && (
          <p className="text-center mt-2 text-sm text-gray-400">{message}</p>
        )}
      </form>
    </div>
  );
}
