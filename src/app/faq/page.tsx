"use client";

import { useState } from "react";

const faqs = [
  "How do I reset my password?",
  "How long does it take to process a request?",
  "How can I track my service request?",
  "Where can I update my contact information?"
];

export default function FAQPage() {
  const [query, setQuery] = useState("");

  const filteredFaqs = faqs.filter((faq) =>
    faq.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold">Frequently Asked Questions</h1>
        <p className="text-gray-600 mt-2">
          Search for answers to common questions.
        </p>
      </header>

      <section className="mb-6">
        <label htmlFor="search" className="block font-medium mb-2">
          Search FAQs
        </label>
        <input
          id="search"
          type="text"
          placeholder="Type a keyword..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full max-w-md border p-2 rounded focus:ring-2 focus:ring-blue-500"
        />
      </section>

      <section aria-label="FAQ results">
        {filteredFaqs.length > 0 ? (
          <ul className="space-y-4">
            {filteredFaqs.map((faq, index) => (
              <li key={index} className="bg-white p-4 rounded shadow">
                {faq}
              </li>
            ))}
          </ul>
        ) : (
          <p role="alert" className="text-red-600">
            No results found.
          </p>
        )}
      </section>
    </main>
  );
}