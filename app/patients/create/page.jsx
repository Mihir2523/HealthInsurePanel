'use client';
import { useState } from 'react';

export default function CreatePatient() {
  const [form, setForm] = useState({ pname: '', page: '', phone: '', address: '' });
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg('');

    const token = localStorage.getItem('authToken');
    if (!token) {
      setMsg('Authentication token missing');
      setLoading(false);
      return;
    }

    try {
      const res = await fetch('/api/patient', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (res.ok) {
        setMsg('Patient created successfully!');
        setForm({ pname: '', page: '', phone: '', address: '' });
      } else {
        setMsg(data.error || 'Something went wrong');
      }
    } catch (err) {
      setMsg('Network error');
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-black text-white p-6 flex flex-col items-center">
      <div className="w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">Create New Patient</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-1">Patient Name</label>
            <input
              name="pname"
              value={form.pname}
              onChange={handleChange}
              required
              className="w-full p-3 rounded-lg bg-gray-800 border border-gray-600 focus:outline-none"
              placeholder="John Doe"
            />
          </div>
          <div>
            <label className="block mb-1">Age</label>
            <input
              name="page"
              type="number"
              value={form.page}
              onChange={handleChange}
              required
              className="w-full p-3 rounded-lg bg-gray-800 border border-gray-600 focus:outline-none"
              placeholder="30"
            />
          </div>
          <div>
            <label className="block mb-1">Phone</label>
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              required
              className="w-full p-3 rounded-lg bg-gray-800 border border-gray-600 focus:outline-none"
              placeholder="+91-9876543210"
            />
          </div>
          <div>
            <label className="block mb-1">Address</label>
            <input
              name="address"
              value={form.address}
              onChange={handleChange}
              className="w-full p-3 rounded-lg bg-gray-800 border border-gray-600 focus:outline-none"
              placeholder="Street, City"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-2 px-4 rounded-lg transition"
          >
            {loading ? 'Creating...' : 'Create Patient'}
          </button>
        </form>
        {msg && <p className="mt-4 text-center text-sm text-green-400">{msg}</p>}
      </div>
    </div>
  );
}
