import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export default function VerificationSection({
  title,
  description,
  children,
  className,
}: {
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("flex w-full flex-col gap-3 rounded-[8px] border border-black-50 p-4 lg:gap-5 lg:p-6", className)}>
      <div className="flex flex-col gap-1">
        <h3 className="text-sm font-bold text-black-500 md:text-base">{title}</h3>
        {description && <p className="text-s text-black-500 md:text-sm">{description}</p>}
      </div>
      {children}
    </section>
  );
}
