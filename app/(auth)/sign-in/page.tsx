'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';

export default function SignInPage() {
  const router = useRouter();
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch('/api/sign-in', {
      method: 'POST',
      body: JSON.stringify(form),
    });

    if (res.ok) {
      router.replace('/studio');
    } else {
      const data = await res.json();
      setError(data.message || 'Login failed');
    }
  }

  return (
    <div className="min-h-screen bg-neutral-900 flex items-center justify-center px-4">
      <form onSubmit={handleSubmit} className="bg-neutral-800 p-6 rounded-xl shadow-md w-full max-w-sm space-y-4">
        <h1 className="text-xl font-semibold text-white">Sign In to your account</h1>

        {error && <p className="text-red-400 text-sm">{error}</p>}


        <label
          htmlFor="username"
          className="text-sm font-medium tracking-tight text-neutral-100"
        >
          Username
        </label>
        <input
          id="username"
          className="mt-2 w-full px-2 py-2 text-sm rounded-md shadow-[var(--shadow-aceternity)] focus:ring-2 focus:outline-none"
          type="text"
          placeholder="Username"
          value={form.username}
          onChange={(e) => setForm({ ...form, username: e.target.value })}
          required
        />


        <label
          htmlFor="password"
          className="text-sm font-medium tracking-tight text-neutral-100"
        >
          Password
        </label>
        <input
          id="password"
          className="mt-2 w-full px-2 py-2 text-sm rounded-md shadow-[var(--shadow-aceternity)] focus:ring-2 focus:outline-none"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
        />

        <Button
          type="submit"
          className="bg-blue-500 hover:bg-blue-600 active:bg-blue-700 text-white mt-5 w-full"
        >
          Sign In
        </Button>
      </form>
    </div>
  );
}
