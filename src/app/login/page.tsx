"use client";

import { useState } from "react";

export default function LoginPage() {
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Simple demo validation
    setError("Invalid credentials. This is a demo login.");
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <section className="bg-white w-full max-w-md p-8 rounded-2xl shadow-md">
        <header className="mb-6">
          <h1 className="text-2xl font-bold">Customer Portal Login</h1>
          <p className="text-gray-600 text-sm mt-2">
            Please sign in to access your dashboard.
          </p>
        </header>

        <form onSubmit={handleSubmit} aria-label="Login form">
          <label htmlFor="email" className="block font-medium mb-1">
            Email Address
          </label>
          <input
            id="email"
            type="email"
            required
            className="w-full border p-2 rounded mb-4 focus:ring-2 focus:ring-blue-500"
          />

          <label htmlFor="password" className="block font-medium mb-1">
            Password
          </label>
          <input
            id="password"
            type="password"
            required
            className="w-full border p-2 rounded mb-4 focus:ring-2 focus:ring-blue-500"
          />

          {error && (
            <p role="alert" className="text-red-600 text-sm mb-4">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full bg-blue-600 text-white p-3 rounded hover:bg-blue-700"
            aria-label="Sign in to your account"
          >
            Sign In
          </button>
        </form>
      </section>
    </main>
  );
}