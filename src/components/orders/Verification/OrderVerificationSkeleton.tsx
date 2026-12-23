export default function OrderVerificationSkeleton() {
  return (
    <div
      className="mx-auto flex w-full max-w-201.5 animate-pulse flex-col gap-8 p-6 py-7.25 md:px-8 lg:p-0"
      aria-label="Loading order verification form"
      aria-busy="true"
    >
      <div className="flex flex-col gap-2">
        <div className="h-6 w-48 rounded bg-black-50" />
        <div className="h-4 w-3/4 rounded bg-black-50" />
      </div>
      {["material", "details", "evidence", "message"].map((section) => (
        <div
          key={section}
          className="flex w-full flex-col gap-4 rounded-[8px] border border-black-50 p-4 lg:p-6"
        >
          <div className="h-5 w-44 rounded bg-black-50" />
          <div className="h-4 w-2/3 rounded bg-black-50" />
          {section !== "message" && (
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="h-11 rounded-[8px] bg-black-50" />
              <div className="h-11 rounded-[8px] bg-black-50" />
            </div>
          )}
          {section === "evidence" && (
            <div className="h-28 rounded-[8px] bg-black-50" />
          )}
          {section === "message" && (
            <div className="h-26 rounded-[8px] bg-black-50" />
          )}
        </div>
      ))}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="h-12 flex-1 rounded-lg bg-black-50" />
        <div className="h-12 flex-1 rounded-lg bg-black-50" />
      </div>
    </div>
  );
}
