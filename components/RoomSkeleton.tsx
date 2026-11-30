export default function RoomSkeleton() {
  return (
    <div className="rounded-2xl border border-[#e4dfd5] bg-[#fffdf8] p-4 shadow-sm animate-pulse">
      <div className="h-40 w-full rounded-xl bg-[#e5e1d8]"></div>

      <div className="mt-4">
        <div className="h-4 w-3/4 rounded bg-[#e5e1d8]"></div>

        <div className="mt-2 h-3 w-1/2 rounded bg-[#e5e1d8]"></div>

        <div className="mt-4 flex items-center justify-between">
          <div className="h-3 w-20 rounded bg-[#e5e1d8]"></div>
          <div className="h-6 w-16 rounded-full bg-[#e5e1d8]"></div>
        </div>

        <div className="mt-4 h-9 w-full rounded-full bg-[#e5e1d8]"></div>
      </div>
    </div>
  );
}