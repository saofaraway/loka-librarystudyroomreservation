import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b border-[#ddd5c7] bg-[#f8f4ea]">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-6">

        {/* Logo */}
        <Link href="/" className="flex items-baseline gap-1">
          <span className="text-lg font-bold tracking-tight text-[#1f3d32]">
            LOKA
          </span>

          <span className="text-[10px] font-medium tracking-widest text-[#81796d]">
          LIBRARY STUDY ROOMS
        </span>
        </Link>

        {/* Navigation */}
        <nav className="flex items-center gap-2 text-sm text-[#555950]">

          {/* Active */}
          <Link
            href="/search"
            className="rounded-full bg-[#1f3d32] px-4 py-2 font-medium text-white"
          >
            ⌕&nbsp; Find a Space
          </Link>

          <Link
            href="/reservation"
            className="rounded-full px-3 py-2 transition hover:bg-[#eee8dc]"
          >
            ◫&nbsp; Reservations
          </Link>

          <Link
            href="/activity"
            className="rounded-full px-3 py-2 transition hover:bg-[#eee8dc]"
          >
            ≡&nbsp; My Activities
          </Link>

          <Link
            href="/help"
            className="rounded-full px-3 py-2 transition hover:bg-[#eee8dc]"
          >
            ⓘ&nbsp; Information & Help
          </Link>

          <Link
            href="/profile"
            className="rounded-full px-3 py-2 transition hover:bg-[#eee8dc]"
          >
            ♙&nbsp; Profile
          </Link>

        </nav>
      </div>
    </header>
  );
}