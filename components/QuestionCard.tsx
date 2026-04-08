export default function QuestionCard({
  question,
  index,
  total,
  selected,
  onAnswer,
  onNext,
  onPrev,
}: any) {
  return (
    <div className="bg-white text-black p-8 rounded-2xl shadow-xl w-[600px]">
      <h2 className="text-lg font-semibold mb-4">
        Q{index + 1}. {question.question}
      </h2>

      <div className="space-y-3">
        {question.options.map((opt: string, i: number) => {
          let color = "bg-gray-100";

          if (selected !== undefined) {
            if (i === question.answer) color = "bg-green-400 text-white";
            else if (i === selected) color = "bg-red-400 text-white";
          }

          return (
            <button
              key={i}
              disabled={selected !== undefined}
              onClick={() => onAnswer(i)}
              className={`w-full text-left px-4 py-3 rounded-lg transition hover:scale-[1.02] ${color}`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      <div className="flex justify-between mt-6">
        <button
          onClick={onPrev}
          disabled={index === 0}
          className="px-4 py-2 bg-gray-300 rounded-lg"
        >
          Prev
        </button>

        <button
          onClick={onNext}
          className="px-4 py-2 bg-purple-600 text-white rounded-lg"
        >
          Next
        </button>
      </div>
    </div>
  );
}