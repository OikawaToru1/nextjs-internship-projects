"use client";

export default function Error() {
  return (
    <div className="flex flex-col items-center pt-30 h-screen">
      <h1 className="text-4xl font-bold mb-4">Something went wrong</h1>
      <p className="text-lg text-gray-600 mb-8">
        An unexpected error occurred. Please try again later.
      </p>
      <button
        onClick={() => window.location.reload()}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Reload Page
      </button>
    </div>
  );
}