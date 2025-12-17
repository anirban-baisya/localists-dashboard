// components/HowItWorks.tsx
import { FileText, Users, ReceiptText, FilePenLine, FileSearchCorner } from "lucide-react";

const steps = [
  {
    title: "Fill in your details for your project",
    Icon: FilePenLine,
  },
  {
    title: "Receive quotes from Professionals",
    Icon: Users,
  },
  {
    title: "Compare your quotes and enjoy great savings",
    Icon: FileSearchCorner,
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-[#F5F7F9] py-14">
      <div className="mx-auto max-w-6xl px-6">
        {/* LEFT‑ALIGNED HEADING */}
        <h2 className="mb-8 text-[28px] font-black leading-tight">
          <span className="text-[#00B4FF]">How</span>{" "}
          <span className="text-[#111827]">it works.</span>
        </h2>

        {/* TRANSPARENT‑FEEL CARDS */}
        <div className="grid gap-10 md:grid-cols-3">
          {steps.map(({ title, Icon }) => (
            <div
              key={title}
              className="flex h-[220px]  flex-col items-center justify-center rounded-[26px] border-4 border-[#E5E7EB]  px-8 text-center"
            >
              <div className="mb-5  items-center justify-center text-[#00B4FF]">
                <Icon className="h-15 w-15" strokeWidth={1.2} />
              </div>
              <p className="text-[19px] font-extrabold leading-snug text-[#111827]">
                {title}
              </p>
            </div>
          ))}
        </div>

        {/* CENTERED GREEN PILL BUTTON */}
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            className="rounded-full bg-[#00C56B] px-10 py-2.5 text-[13px] font-semibold text-white shadow-[0_10px_25px_rgba(16,185,129,0.5)]"
          >
            Get Started
          </button>
        </div>
      </div>
    </section>
  );
}
