export default function Loading() {
  return (
    <div className="min-h-screen bg-[#0b0f19] p-6">
      <div className="mx-auto max-w-[1400px] animate-pulse space-y-6">
        <div className="h-20 rounded-[28px] bg-white/5" />
        <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
          <div className="space-y-6">
            <div className="h-72 rounded-[32px] bg-white/5" />
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="h-40 rounded-[28px] bg-white/5" />
              ))}
            </div>
          </div>
          <div className="h-[560px] rounded-[32px] bg-white/5" />
        </div>
      </div>
    </div>
  );
}
