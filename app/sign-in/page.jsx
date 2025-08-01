'use client';

import { SignIn } from '@clerk/nextjs';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@clerk/nextjs';

export default function SignInPage() {
  const router = useRouter();
  const { isSignedIn, getToken } = useAuth();

  useEffect(() => {
    const handleSignIn = async () => {
      if (isSignedIn) {
        try {
          const token = await getToken();
          if (token) {
            sessionStorage.setItem('authToken', token);
          }
          router.push('/');
        } catch (error) {
          console.error('Error getting token:', error);
        }
      }
    };

    handleSignIn();
  }, [isSignedIn, getToken, router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white">
      <SignIn 
        routing="hash" 
        signUpUrl="/sign-up"
        afterSignInUrl="/"
        afterSignUpUrl="/"
      />
    </div>
  );
}