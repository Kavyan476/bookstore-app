export default function Loading() {
  return (
    <main className="max-w-xl mx-auto p-8 text-center">
      <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-blue-600 mx-auto mb-4" />
      <h2 className="text-lg text-gray-600">Loading...</h2>
    </main>
  );
}
