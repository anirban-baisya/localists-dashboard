// components/shared/JobCard.tsx
import Image from "next/image";

type JobCardProps = {
  title: string;
  image: string;
};

export default function JobCard({ title, image }: JobCardProps) {
  return (
    <article className="flex h-[360px] w-[260px] flex-col overflow-hidden rounded-[26px] bg-[#00B4FF] ">
      {/* Title strip */}
      <div className="px-6 pt-5 pb-3">
        <h3 className="text-[18px] font-semibold leading-none text-white">
          {title}
        </h3>
      </div>

      {/* Image + Explore button */}
      <div className="relative mx-4 mb-5 flex-1 overflow-hidden rounded-[24px] bg-white">
        <Image
          src={image}
          alt={title}
          fill
          sizes="260px"
          className="object-cover"
        />

        <button
          type="button"
          className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-white px-6 py-2 text-[14px] font-semibold text-slate-900 "
        >
          Explore
        </button>
      </div>
    </article>
  );
}
