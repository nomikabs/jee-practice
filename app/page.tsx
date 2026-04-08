import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-900 to-black text-white px-6">

      <h1 className="text-6xl font-extrabold mb-6 text-center tracking-tight">
        Crack JEE with Confidence 🚀
      </h1>

      <p className="text-gray-300 text-lg text-center max-w-xl mb-10">
        Practice subject-wise quizzes with instant feedback, track your score,
        and improve step-by-step.
      </p>

      <Link href="/quiz">
        <button className="bg-white text-black px-8 py-4 rounded-2xl font-semibold text-lg hover:scale-105 transition duration-300 shadow-lg">
          Start Practice
        </button>
      </Link>

    </main>
  );
}