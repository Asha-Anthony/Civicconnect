"use client";

import { useState } from "react";

export default function SubmitRequestPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <section className="bg-white w-full max-w-lg p-8 rounded-2xl shadow-md">
        <header className="mb-6">
          <h1 className="text-2xl font-bold">Submit Service Request</h1>
          <p className="text-gray-600 text-sm mt-2">
            Provide details about your issue and our team will assist you.
          </p>
        </header>

        {!submitted ? (
          <form onSubmit={handleSubmit} aria-label="Service request form">
            <label htmlFor="category" className="block font-medium mb-1">
              Category
            </label>
            <select
              id="category"
              required
              className="w-full border p-2 rounded mb-4 focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select a category</option>
              <option>Water Services</option>
              <option>Road Maintenance</option>
              <option>Waste Management</option>
            </select>

            <label htmlFor="details" className="block font-medium mb-1">
              Request Details
            </label>
            <textarea
              id="details"
              rows={4}
              required
              className="w-full border p-2 rounded mb-6 focus:ring-2 focus:ring-blue-500"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white p-3 rounded hover:bg-blue-700"
              aria-label="Submit service request"
            >
              Submit Request
            </button>
          </form>
        ) : (
          <div role="alert" aria-live="polite">
            <h2 className="text-green-600 font-semibold mb-2">
              Request Submitted Successfully
            </h2>
            <p className="text-gray-700">
              You will receive updates via email.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}