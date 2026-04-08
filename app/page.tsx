"use client";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-blue-600 text-white">
      <h1 className="text-4xl font-bold mb-4">JEE Practice</h1>

      <Link href="/quiz">
        <button className="bg-white text-blue-600 px-6 py-2 rounded hover:bg-gray-200">
          Start Practice
        </button>
      </Link>
    </div>
  );
}