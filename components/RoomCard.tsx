import Image from "next/image";
import Link from "next/link";

interface RoomCardProps {
  image: string;
  name: string;
  type: string;
  capacity: string;
  isAvailable: boolean;
  detailLink: string;
  openSlots: number;
  floor: string;
}

export default function RoomCard({
  image,
  name,
  type,
  capacity,
  isAvailable,
  detailLink,
  openSlots,
  floor,
}: RoomCardProps) {
  return (
    <article className="overflow-hidden rounded-xl border border-[#e1dbcf] bg-[#fffdf8] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">

      {/* Room Image */}
      <div className="relative h-40 w-full overflow-hidden">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover transition duration-300 hover:scale-105"
        />

        {/* Availability badge */}
        <div
            className={`absolute right-3 top-3 rounded-full px-3 py-1.5 text-xs font-medium ${
              isAvailable
                ? "bg-[#e4f0e7] text-[#286044]"
                : "bg-[#f5e1df] text-[#9a3934]"
            }`}
          >
            {isAvailable ? "● Tersedia" : "● Tidak tersedia"}
          </div>
      </div>

      {/* Content */}
      <div className="p-4">

        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-serif text-lg text-[#27342d]">
              {name}
            </h3>

            <p className="mt-0.5 text-xs text-[#8a8276]">
              {type} · {floor}
            </p>
          </div>

          <button
            type="button"
            className="text-[#8c948b] transition hover:text-[#315f4c]"
            aria-label={`Tambahkan ${name} ke favorit`}
          >
            ♡
          </button>
        </div>

        {/* Capacity */}
        <div className="mt-3 flex items-center gap-2 text-xs text-[#666b65]">
          <span>♙</span>
          <span>{capacity}</span>
        </div>

        {/* Open slots */}
        <div className="mt-3 flex items-center justify-between border-t border-[#eee8dc] pt-3">

          <Link
            href={detailLink}
            className="rounded-full border border-[#ddd5c7] px-3 py-1.5 text-[10px] font-medium text-[#4e554f] transition hover:bg-[#f1ece2]"
          >
            Room details&nbsp; →
          </Link>

        </div>
      </div>
    </article>
  );
}