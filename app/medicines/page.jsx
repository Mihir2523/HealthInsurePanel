'use client';
import { useEffect, useState } from 'react';

export default function AllMedicines() {
  const [data, setData] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    async function fetchData() {
      try {
        const token = localStorage.getItem('authToken');
        if (!token) {
          setMessage('Authentication token missing.');
          return;
        }

        const res = await fetch('/api/medicine', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!res.ok) throw new Error('Failed to fetch medicines');
        const json = await res.json();
        setData(json.payload.patients || []);
      } catch (err) {
        console.error(err);
        setMessage('Failed to load medicines.');
      }
    }

    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-black text-white p-4">
      <h1 className="text-2xl font-bold mb-6 text-center">All Medicine Records</h1>
      {message && <p className="text-center text-red-400 mb-4">{message}</p>}
      {data.length === 0 && !message ? (
        <p className="text-center text-gray-400">No medicines found.</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {data.map((med) => (
            <div key={med._id} className="bg-gray-900 p-4 rounded shadow">
              <p><span className="font-semibold text-gray-300">Patient:</span> {med.patient?.pname || 'N/A'}</p>
              <p><span className="font-semibold text-gray-300">Phone:</span> {med.patient?.phone || 'N/A'}</p>
              <p><span className="font-semibold text-gray-300">Medicine(s):</span> {med.medicine.join(', ')}</p>
              <p><span className="font-semibold text-gray-300">Last Taken:</span> {new Date(med.lastTaken).toLocaleDateString()}</p>
              <p><span className="font-semibold text-gray-300">Next Dose:</span> {new Date(med.nextDate).toLocaleDateString()}</p>
              <p><span className="font-semibold text-gray-300">Cycle Days:</span> {med.days} day(s)</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
