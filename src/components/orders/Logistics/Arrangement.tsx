
export default function Arrangement({
  icon,
  label,
}: {
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <div className="flex items-center gap-2 text-black-500">
      <span className="flex size-5 shrink-0 items-center justify-center [&_svg]:size-5">
        {icon}
      </span>
      <span>{label}</span>
    </div>
  );
}