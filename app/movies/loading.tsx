"use client";

export default function Loading() {
  return (
    <div className="flex justify-center items-center h-screen p-10">
      <div className="text-center flex">
        <div className="text-lg font-semibold">
          <span className="text-blue-600">Loading Movies</span>
          <div className="flex h-screen items-center justify-center">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-300 border-t-blue-600" />
          </div>
        </div>
      </div>
    </div>
  );
}