import './globals.css';
import Link from 'next/link';
import { ClerkProvider } from '@clerk/nextjs';

export const metadata = {
  title: 'Patient Tracker',
  description: 'Medicine and Therapy Session Reminder App',
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className="bg-black text-white">
          {children}
          <Link
            href="/"
            className="fixed bottom-6 right-6 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full shadow-lg transition"
          >
            Home
          </Link>
        </body>
      </html>
    </ClerkProvider>
  );
}
