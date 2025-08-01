'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function CreateMedicine() {
  const [patients, setPatients] = useState([]);
  const [form, setForm] = useState({
    lastTaken: '',
    days: '',
    nextDate: '',
    medicine: '',
    patient: '',
  });
  const [message, setMessage] = useState('');
  const router = useRouter();

  const token =
    typeof window !== 'undefined' ? localStorage.getItem('authToken') : null;

  useEffect(() => {
    if (!token) router.push('/sign-in');
  }, [token]);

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

  useEffect(() => {
    if (form.lastTaken && form.days) {
      const lastDate = new Date(form.lastTaken);
      lastDate.setDate(lastDate.getDate() + Number(form.days));
      const iso = lastDate.toISOString().split('T')[0];
      setForm((prev) => ({ ...prev, nextDate: iso }));
    }
  }, [form.lastTaken, form.days]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const body = {
        ...form,
        days: Number(form.days),
        medicine: form.medicine.split(',').map((m) => m.trim()),
      };
      const res = await fetch('/api/medicine', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error('Failed to add medicine');
      setMessage('Medicine added successfully!');
      setForm({
        lastTaken: '',
        days: '',
        nextDate: '',
        medicine: '',
        patient: '',
      });
    } catch (err) {
      console.error(err);
      setMessage('Error adding medicine');
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-4">
      <h1 className="text-2xl font-bold text-center mb-6">Add Medicine Entry</h1>
      <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-4">
        <label className="block">
          <span className="text-gray-300">Last Taken Date:</span>
          <input
            type="date"
            name="lastTaken"
            value={form.lastTaken}
            onChange={handleChange}
            required
            className="w-full bg-gray-800 p-2 rounded mt-1"
          />
        </label>

        <label className="block">
          <span className="text-gray-300">Repeat After (Days):</span>
          <input
            type="number"
            name="days"
            value={form.days}
            onChange={handleChange}
            placeholder="e.g. 7"
            required
            className="w-full bg-gray-800 p-2 rounded mt-1"
          />
        </label>

        <label className="block">
          <span className="text-gray-300">Next Dose Date (auto-calculated):</span>
          <input
            type="date"
            name="nextDate"
            value={form.nextDate}
            disabled
            className="w-full bg-gray-700 text-gray-400 p-2 rounded mt-1"
          />
        </label>

        <label className="block">
          <span className="text-gray-300">Medicine Names (comma separated):</span>
          <input
            type="text"
            name="medicine"
            value={form.medicine}
            onChange={handleChange}
            placeholder="Paracetamol, Ibuprofen"
            className="w-full bg-gray-800 p-2 rounded mt-1"
          />
        </label>

        <label className="block">
          <span className="text-gray-300">Select Patient:</span>
          <select
            name="patient"
            value={form.patient}
            onChange={handleChange}
            required
            className="w-full bg-gray-800 p-2 rounded mt-1"
          >
            <option value="">-- Select Patient --</option>
            {patients.map((p) => (
              <option key={p._id} value={p._id}>
                {p.pname} ({p.phone})
              </option>
            ))}
          </select>
        </label>

        <button
          type="submit"
          className="w-full bg-green-600 p-2 rounded font-bold hover:bg-green-700"
        >
          Add Medicine
        </button>
        {message && <p className="text-center text-sm mt-2">{message}</p>}
      </form>
    </div>
  );
}
