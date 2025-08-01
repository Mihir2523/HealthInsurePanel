'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (!token) {
      router.push('/sign-in');
    }
  }, []);

  const links = [
    { path: '/patients', label: 'All Patients' },
    { path: '/patients/create', label: 'Create Patient' },
    { path: '/sessions', label: 'All Sessions' },
    { path: '/sessions/create', label: 'Create Session' },
    { path: '/medicines', label: 'All Medicines' },
    { path: '/medicines/create', label: 'Create Medicine' },
    { path: '/medicines-today', label: "Today's Medicines" },
    { path: '/sessions-today', label: "Today's Sessions" },
  ];

  const buttonColors = [
    'bg-indigo-600 hover:bg-indigo-500',
    'bg-teal-600 hover:bg-teal-500',
    'bg-purple-600 hover:bg-purple-500',
    'bg-pink-600 hover:bg-pink-500',
    'bg-blue-600 hover:bg-blue-500',
    'bg-emerald-600 hover:bg-emerald-500',
    'bg-yellow-600 hover:bg-yellow-500 text-black',
    'bg-orange-600 hover:bg-orange-500',
  ];

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <h1 className="text-4xl font-extrabold text-center mb-10 tracking-tight leading-tight text-white">
          Patient & Medicine Tracker
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {links.map((link, index) => (
            <Link
              key={link.path}
              href={link.path}
              className={`block rounded-lg px-4 py-3 text-center font-semibold shadow-lg transition ${buttonColors[index % buttonColors.length]}`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
