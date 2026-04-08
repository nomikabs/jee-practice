"use client";

import { useState } from "react";
import { questionBank } from "@/data/questions";
import SubjectCard from "@/components/SubjectCard";
import QuestionCard from "@/components/QuestionCard";
import ProgressBar from "@/components/ProgressBar";

export default function QuizPage() {
  const [subject, setSubject] = useState<string | null>(null);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);

  if (!subject) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-black to-purple-900 text-white">

        <h1 className="text-3xl font-bold mb-8">Choose Subject</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {Object.keys(questionBank).map((subj) => (
            <SubjectCard key={subj} subject={subj} onClick={() => setSubject(subj)} />
          ))}
        </div>

      </main>
    );
  }

  const questions = questionBank[subject];
  const current = questions[index];

  const handleNext = (isCorrect: boolean) => {
    if (isCorrect) setScore((s) => s + 1);

    if (index + 1 < questions.length) {
      setIndex(index + 1);
    } else {
      alert(`Score: ${score + (isCorrect ? 1 : 0)} / ${questions.length}`);
      setSubject(null);
      setIndex(0);
      setScore(0);
    }
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-100 px-4">

      <div className="w-full max-w-xl">

        <h1 className="text-xl font-bold mb-2 text-center">
          {subject} Quiz
        </h1>

        <p className="text-center text-gray-500 mb-4">
          Score: {score}
        </p>

        <ProgressBar current={index + 1} total={questions.length} />

        <QuestionCard
          question={current.question}
          options={current.options}
          answer={current.answer}
          onNext={handleNext}
        />

      </div>

    </main>
  );
}