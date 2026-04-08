"use client";

import { useState } from "react";

type Props = {
  question: string;
  options: string[];
  answer: string;
  onNext: (isCorrect: boolean) => void;
};

export default function QuestionCard({
  question,
  options,
  answer,
  onNext,
}: Props) {
  const [selected, setSelected] = useState<string | null>(null);

  const handleClick = (opt: string) => {
    if (selected) return;
    setSelected(opt);

    setTimeout(() => {
      onNext(opt === answer);
    }, 800);
  };

  return (
    <div className="bg-white text-black p-6 rounded-2xl shadow-xl transition-all animate-fade-in">

      <h2 className="text-lg font-semibold mb-4">{question}</h2>

      <div className="space-y-3">
        {options.map((opt, i) => {
          let style = "bg-gray-100";

          if (selected) {
            if (opt === answer) style = "bg-green-400";
            else if (opt === selected) style = "bg-red-400";
          }

          return (
            <button
              key={i}
              onClick={() => handleClick(opt)}
              className={`w-full px-4 py-2 rounded-lg text-left transition ${style}`}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}