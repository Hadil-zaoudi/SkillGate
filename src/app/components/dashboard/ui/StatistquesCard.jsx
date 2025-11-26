import Image from "next/image";

export default function StatistquesCard({ title, value, icon }) {
  return (
    <div className="flex flex-col md:flex-row justify-start gap-4 md:gap-8 px-4 md:px-6 py-3 items-center rounded-xl shadow-lg">
      <Image src={icon} width={70} height={70} alt={title} />
      <div className="flex flex-col gap-2 py-4 text-center md:text-left">
        <span className="text-xl md:text-2xl font-semibold">{value || "0"}</span>
        <p className="text-sm md:text-base">{title}</p>
      </div>
    </div>
  );
}
