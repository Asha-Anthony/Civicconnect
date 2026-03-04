export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-gray-600 mt-2">
          View your recent service requests and updates.
        </p>
      </header>

      <section aria-label="Recent requests" className="grid gap-6 md:grid-cols-2">
        <article className="bg-white p-6 rounded-xl shadow">
          <h2 className="font-semibold text-lg mb-2">
            Water Service Interruption
          </h2>
          <p className="text-gray-600 text-sm mb-2">
            Submitted: March 2, 2026
          </p>
          <p className="text-green-600 font-medium">Status: Resolved</p>
        </article>

        <article className="bg-white p-6 rounded-xl shadow">
          <h2 className="font-semibold text-lg mb-2">
            Street Light Repair
          </h2>
          <p className="text-gray-600 text-sm mb-2">
            Submitted: March 3, 2026
          </p>
          <p className="text-yellow-600 font-medium">Status: In Progress</p>
        </article>
      </section>
    </main>
  );
}