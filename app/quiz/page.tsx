"use client";
import { useState } from "react";
import { questions } from "@/data/questions";

export default function QuizPage() {
  const [subject, setSubject] = useState<string | null>(null);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);

  const filtered = questions.filter(q => q.subject === subject);

  // HANDLE ANSWER
  const handleAnswer = (i: number) => {
    if (selected !== null) return;

    setSelected(i);

    if (filtered[index].answer === i) {
      setScore(score + 1);
    }
  };

  // SUBJECT PAGE
  if (!subject) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
        <h1 className="text-2xl mb-6 font-bold">Select Subject</h1>

        <div className="flex gap-4">
          {["Maths", "Physics", "Chemistry"].map(s => (
            <button
              key={s}
              onClick={() => setSubject(s)}
              className="bg-blue-500 text-white px-6 py-3 rounded hover:bg-blue-600"
            >
              {s}
            </button>
          ))}
        </div>
      </div>
    );
  }

  // RESULT PAGE
  if (index >= 15) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h2 className="text-2xl">Score: {score}/15</h2>

        <button
          onClick={() => {
            setSubject(null);
            setIndex(0);
            setScore(0);
            setSelected(null);
          }}
          className="mt-4 bg-blue-500 text-white px-4 py-2 rounded"
        >
          Switch Subject
        </button>
      </div>
    );
  }

  const q = filtered[index];

  // QUESTION PAGE
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white">
      <div className="w-[500px] border p-6 rounded shadow">
        <h2 className="mb-4 font-semibold">
          Q{index + 1}. {q.question}
        </h2>

        <div className="space-y-3">
          {q.options.map((opt, i) => {
            let color = "bg-gray-200";

            if (selected !== null) {
              if (i === q.answer) color = "bg-green-400 text-white";
              else if (i === selected) color = "bg-red-400 text-white";
            }

            return (
              <button
                key={i}
                onClick={() => handleAnswer(i)}
                disabled={selected !== null}
                className={`w-full text-left px-4 py-2 rounded ${color}`}
              >
                {opt}
              </button>
            );
          })}
        </div>

        <div className="flex justify-between mt-4">
          <button
            onClick={() => {
              setIndex(index - 1);
              setSelected(null);
            }}
            disabled={index === 0}
            className="bg-gray-300 px-3 py-1 rounded"
          >
            Prev
          </button>

          <button
            onClick={() => {
              setIndex(index + 1);
              setSelected(null);
            }}
            className="bg-blue-500 text-white px-3 py-1 rounded"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}