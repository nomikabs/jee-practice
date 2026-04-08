type Props = {
  subject: string;
  onClick: () => void;
};

export default function SubjectCard({ subject, onClick }: Props) {
  return (
    <div
      onClick={onClick}
      className="cursor-pointer bg-white/10 backdrop-blur-lg p-6 rounded-2xl text-center hover:scale-105 transition border border-white/20"
    >
      <h2 className="text-xl font-semibold">{subject}</h2>
    </div>
  );
}