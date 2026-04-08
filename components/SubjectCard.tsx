export default function SubjectCard({ subject, onClick }: any) {
  return (
    <div
      onClick={() => onClick(subject)}
      className="cursor-pointer px-8 py-6 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 hover:scale-110 transition text-xl font-semibold shadow-lg"
    >
      {subject}
    </div>
  );
}