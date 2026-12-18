"use client";

export default function Loading() {
  return (
    <div className="flex justify-center items-center h-screen">
      <div className="text-center flex">
        <p className="text-lg font-semibold">
          Loading movies{" "}
          <div className="flex h-screen items-center justify-center">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-300 border-t-blue-600" />
          </div>
        </p>
      </div>
    </div>
  );
}