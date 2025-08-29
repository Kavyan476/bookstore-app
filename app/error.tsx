"use client";

export default function ErrorPage({ error }: { error: Error }) {
  return (
    <main className="max-w-xl mx-auto p-8 text-center">
      <h1 className="text-2xl font-bold text-red-600 mb-4">Something went wrong</h1>
      <p className="text-gray-700 mb-2">{error?.message || "An unexpected error occurred."}</p>
      <button
        className="mt-4 px-4 py-2 bg-blue-600 text-white rounded shadow"
        onClick={() => window.location.reload()}
      >
        Reload Page
      </button>
    </main>
  );
}
