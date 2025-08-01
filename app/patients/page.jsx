'use client';
import { useEffect, useState } from 'react';

export default function PatientsList() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    async function fetchPatients() {
      try {
        const token = localStorage.getItem('authToken');
        if (!token) {
          setMessage('Authentication token missing.');
          setLoading(false);
          return;
        }

        const res = await fetch('/api/patient', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!res.ok) {
          throw new Error('Failed to fetch patients');
        }

        const data = await res.json();
        setPatients(data.payload.patients || []);
      } catch (err) {
        console.error('Error fetching patients:', err);
        setMessage('Failed to load patients.');
      } finally {
        setLoading(false);
      }
    }

    fetchPatients();
  }, []);

  return (
    <div className="min-h-screen bg-black text-white p-4">
      <h1 className="text-2xl font-bold mb-4 text-center">All Patients</h1>

      {message && (
        <p className="text-center text-red-400 mb-4">{message}</p>
      )}

      {loading ? (
        <p className="text-center">Loading...</p>
      ) : patients.length === 0 ? (
        <p className="text-center text-gray-400">No patients found</p>
      ) : (
        <div className="space-y-4">
          {patients.map((patient) => (
            <div
              key={patient._id}
              className="bg-gray-800 p-4 rounded-lg shadow hover:shadow-lg transition"
            >
              <p><span className="text-gray-400">Name:</span> {patient.pname}</p>
              <p><span className="text-gray-400">Age:</span> {patient.page}</p>
              <p><span className="text-gray-400">Phone:</span> {patient.phone}</p>
              <p><span className="text-gray-400">Address:</span> {patient.address || 'N/A'}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
