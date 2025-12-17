// components/shared/ServiceTag.tsx
type Props = { label: string };

export default function ServiceTag({ label }: Props) {
  return (
    <button className="border-2 border-white px-4 py-2 rounded-full text-sm font-medium shadow-sm hover:bg-localDark transition">
      {label}
    </button>
  );
}
