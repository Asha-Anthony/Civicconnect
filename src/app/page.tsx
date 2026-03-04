import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6">
      <section className="bg-white w-full max-w-2xl p-10 rounded-2xl shadow-md text-center">
        <header className="mb-8">
          <h1 className="text-3xl font-bold mb-2">
            CivicConnect Customer Portal
          </h1>
          <p className="text-gray-600">
            A responsive and accessible service portal built with Next.js and Tailwind CSS.
          </p>
        </header>

        <nav aria-label="Main navigation">
          <ul className="grid gap-4 sm:grid-cols-2">
            <li>
              <Link
                href="/login"
                className="block bg-blue-600 text-white p-4 rounded-lg hover:bg-yellow-700"
              >
                Login
              </Link>
            </li>

            <li>
              <Link
                href="/dashboard"
                className="block bg-blue-600 text-white p-4 rounded-lg hover:bg-green-700"
              >
                Dashboard
              </Link>
            </li>

            <li>
              <Link
                href="/submit-request"
                className="block bg-blue-600 text-white p-4 rounded-lg hover:bg-purple-700"
              >
                Submit Request
              </Link>
            </li>

            <li>
              <Link
                href="/faq"
                className="block bg-blue-700 text-white p-4 rounded-lg hover:bg-gray-800"
              >
                FAQ
              </Link>
            </li>
          </ul>
        </nav>

        <footer className="mt-10 text-sm text-gray-500">
          Built using semantic HTML, ARIA attributes, and responsive design principles.
        </footer>
      </section>
    </main>
  );
}