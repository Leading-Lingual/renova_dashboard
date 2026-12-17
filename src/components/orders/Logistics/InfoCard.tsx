export default function InfoCard({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <>
      <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-500 text-white [&_svg]:size-5">
        {icon}
      </span>
      <span className="flex min-w-0 flex-col gap-1">
        <span className="text-base font-bold">{label}</span>
        <span className="wrap-break-word text-xs">{value}</span>
      </span>
    </>
  );

  return href ? (
    <a
      href={href}
      className="flex min-h-20 items-center gap-4 rounded-lg border border-black-50 bg-[#f8f8f8] p-4 text-black-500"
    >
      {content}
    </a>
  ) : (
    <div className="flex min-h-20 items-center gap-4 rounded-lg border border-black-50 bg-[#f8f8f8] p-4 text-black-500">
      {content}
    </div>
  );
}