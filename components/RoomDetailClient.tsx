"use client";

import { useState } from "react";
import Link from "next/link";

type Room = {
  id: string;
  name: string;
  type: string;
  floor: string;
  description: string;
  images: string[];
  roomType: string;
  atmosphere: string;
  capacity: string;
  amenities: {
    name: string;
    available: boolean;
  }[];
};

type RoomDetailClientProps = {
  room: Room;
};

const dates = [
  {
    day: "Fri",
    date: "20",
  },
  {
    day: "Sat",
    date: "21",
  },
  {
    day: "Sun",
    date: "22",
  },
  {
    day: "Mon",
    date: "23",
  },
  {
    day: "Tue",
    date: "24",
  },
];

const schedule = [
  {
    time: "9:00 AM",
    available: true,
  },
  {
    time: "10:00 AM",
    available: true,
  },
  {
    time: "11:00 AM",
    available: true,
  },
  {
    time: "12:00 PM",
    available: true,
  },
  {
    time: "1:00 PM",
    available: true,
  },
  {
    time: "2:00 PM",
    available: true,
  },
  {
    time: "3:00 PM",
    available: true,
  },
  {
    time: "4:00 PM",
    available: false,
  },
  {
    time: "5:00 PM",
    available: false,
  },
  {
    time: "6:00 PM",
    available: false,
  },
  {
    time: "7:00 PM",
    available: false,
  },
  {
    time: "8:00 PM",
    available: true,
  },
];

export default function RoomDetailClient({
  room,
}: RoomDetailClientProps) {
  const [selectedDate, setSelectedDate] = useState(0);
  const [selectedTime, setSelectedTime] = useState<string | null>(
    null
  );

  const [selectedImage, setSelectedImage] = useState(0);

  const [duration, setDuration] = useState(1);

  const currentImage = room.images[selectedImage];

  return (
    <div className="min-h-screen bg-[#f5f0e6] text-[#343a35]">

      {/* Breadcrumb */}
      <div className="border-b border-[#e5dfd3] bg-[#eee8dc]">
        <div className="mx-auto max-w-6xl px-6 py-2.5 text-xs text-[#7c776e]">

          <span>⌂</span>
          <span className="mx-2">Home</span>

          <span>›</span>

          <Link
            href="/search"
            className="mx-2 hover:text-[#2e654f]"
          >
            Find a Room
          </Link>

          <span>›</span>

          <span className="mx-2">
            Room details
          </span>

          <span>›</span>

          <span className="ml-2 font-medium text-[#4d554d]">
            {room.name}
          </span>

        </div>
      </div>

      <main className="mx-auto max-w-6xl px-6 py-8">

        {/* Back */}
        <Link
          href="/search"
          className="inline-flex items-center gap-2 text-xs text-[#697169] transition hover:text-[#2e654f]"
        >
          ← Back to search results
        </Link>

        {/* Main layout */}
        <div className="mt-7 grid gap-7 lg:grid-cols-[1.35fr_0.85fr]">

          {/* ================================================== */}
          {/* LEFT */}
          {/* ================================================== */}

          <section>

            {/* Room title */}
            <div>
              <p className="text-[11px] font-medium uppercase tracking-widest text-[#6d766d]">
                Room details · {room.floor}
              </p>

              <h1 className="mt-1 font-serif text-3xl font-medium text-[#26352d] sm:text-4xl">
                {room.name}
              </h1>

              <p className="mt-2 max-w-xl text-sm leading-6 text-[#6d756d]">
                {room.description}
              </p>
            </div>

            {/* Main image */}
            <div className="relative mt-5 overflow-hidden rounded-2xl border border-[#ddd5c7] bg-[#e6dfd2]">

              <img
                src={currentImage}
                alt={`${room.name} image ${selectedImage + 1}`}
                className="h-[320px] w-full object-cover sm:h-[360px]"
              />

              {/* Previous */}
              {room.images.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    setSelectedImage((current) =>
                      current === 0
                        ? room.images.length - 1
                        : current - 1
                    )
                  }
                  className="absolute left-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-[#fffdf8]/90 text-[#4e554f] shadow-sm transition hover:bg-white"
                  aria-label="Previous image"
                >
                  ←
                </button>
              )}

              {/* Next */}
              {room.images.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    setSelectedImage((current) =>
                      current === room.images.length - 1
                        ? 0
                        : current + 1
                    )
                  }
                  className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-[#fffdf8]/90 text-[#4e554f] shadow-sm transition hover:bg-white"
                  aria-label="Next image"
                >
                  →
                </button>
              )}

              {/* Image counter */}
              {room.images.length > 1 && (
                <div className="absolute bottom-3 right-3 rounded-full bg-[#26352d]/80 px-2.5 py-1 text-[10px] text-white">
                  {selectedImage + 1}/{room.images.length}
                </div>
              )}

            </div>

            {/* Thumbnails */}
            {room.images.length > 1 && (
              <div className="mt-2 grid grid-cols-3 gap-2">
                {room.images.map((image, index) => (
                  <button
                    type="button"
                    key={image}
                    onClick={() => setSelectedImage(index)}
                    className={`overflow-hidden rounded-xl border-2 transition ${
                      selectedImage === index
                        ? "border-[#2e654f]"
                        : "border-transparent"
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${room.name} thumbnail ${index + 1}`}
                      className="h-20 w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Basic information */}
            <div className="mt-3 grid grid-cols-3 gap-2">

              <div className="rounded-xl bg-[#eae1d0] p-4">
                <p className="text-[10px] uppercase tracking-wider text-[#77776e]">
                  Room type
                </p>

                <p className="mt-1.5 text-sm font-medium text-[#354039]">
                  {room.roomType}
                </p>
              </div>

              <div className="rounded-xl bg-[#eae1d0] p-4">
                <p className="text-[10px] uppercase tracking-wider text-[#77776e]">
                  Atmosphere
                </p>

                <p className="mt-1.5 text-sm font-medium text-[#354039]">
                  {room.atmosphere}
                </p>
              </div>

              <div className="rounded-xl bg-[#eae1d0] p-4">
                <p className="text-[10px] uppercase tracking-wider text-[#77776e]">
                  Capacity
                </p>

                <p className="mt-1.5 text-sm font-medium text-[#354039]">
                  {room.capacity}
                </p>
              </div>

            </div>

            {/* Amenities */}
            <section className="mt-7">

              <h2 className="font-serif text-xl text-[#29372f]">
                Room amenities
              </h2>

              <div className="mt-3 flex flex-wrap gap-2">

                {room.amenities.map((amenity) => (
                  <div
                    key={amenity.name}
                    className={`flex items-center gap-2 rounded-full border px-3 py-2 text-xs ${
                      amenity.available
                        ? "border-[#d9e1d9] bg-[#fffdf8] text-[#596159]"
                        : "border-[#ead9d4] bg-[#fffdf8] text-[#817b70]"
                    }`}
                  >

                    <span>
                      {amenity.available ? "✓" : "×"}
                    </span>

                    <span>
                      {amenity.name}
                    </span>

                  </div>
                ))}

              </div>

            </section>

          </section>

          {/* ================================================== */}
          {/* RIGHT - AVAILABILITY */}
          {/* ================================================== */}

          <aside>

            <div className="sticky top-5 rounded-2xl border border-[#e0d8ca] bg-[#fffdf8] p-5 shadow-sm">

              {/* Header */}
              <div className="flex items-center justify-between">

                <h2 className="text-base font-semibold text-[#354039]">
                  Availability
                </h2>

                <button
                  type="button"
                  className="text-xs text-[#777f77] transition hover:text-[#2e654f]"
                >
                  ♡ Save
                </button>

              </div>

              {/* Dates */}
              <div className="mt-3 grid grid-cols-5 gap-1.5">

                {dates.map((date, index) => {
                  const active =
                    selectedDate === index;

                  return (
                    <button
                      key={`${date.day}-${date.date}`}
                      type="button"
                      onClick={() => {
                        setSelectedDate(index);
                        setSelectedTime(null);
                      }}
                      className={`rounded-lg px-1 py-2 text-center transition ${
                        active
                          ? "bg-[#263d32] text-white"
                          : "bg-[#eee7d8] text-[#555d55] hover:bg-[#e3dac8]"
                      }`}
                    >
                      <span className="block text-[10px]">
                        {date.day}
                      </span>

                      <span className="mt-0.5 block text-sm font-semibold">
                        {date.date}
                      </span>
                    </button>
                  );
                })}

              </div>

              {/* Available count */}
              <p className="mt-3 text-xs text-[#5e6c61]">
                ✓ 8 of 12 hours free
              </p>

              {/* Schedule */}
              <div className="mt-4">

                <p className="text-[10px] font-medium uppercase tracking-wider text-[#817b70]">
                  Schedule · Friday, November 20
                </p>

                <div className="mt-2 space-y-1">

                  {schedule.map((slot) => {

                    const isSelected =
                      selectedTime === slot.time;

                    return (
                      <button
                        type="button"
                        key={slot.time}
                        disabled={!slot.available}
                        onClick={() =>
                          slot.available &&
                          setSelectedTime(slot.time)
                        }
                        className={`group flex w-full items-center gap-2 rounded-md px-1.5 py-1.5 text-left transition ${
                          isSelected
                            ? "bg-[#e0ece5]"
                            : "hover:bg-[#f2eee6]"
                        } ${
                          !slot.available
                            ? "cursor-not-allowed"
                            : ""
                        }`}
                      >

                        {/* Time */}
                        <span className="w-12 shrink-0 text-[10px] text-[#777d76]">
                          {slot.time}
                        </span>

                        {/* Line */}
                        <span
                          className={`h-1 flex-1 rounded-full ${
                            slot.available
                              ? "bg-[#b9cdbf]"
                              : "bg-[#e9b8aa]"
                          }`}
                        />

                        {/* Status */}
                        <span
                          className={`w-14 text-right text-[9px] ${
                            slot.available
                              ? "text-[#397154]"
                              : "text-[#b35d4d]"
                          }`}
                        >
                          {slot.available
                            ? isSelected
                              ? "Selected"
                              : "✓ Available"
                            : "× Reserved"}
                        </span>

                      </button>
                    );
                  })}

                </div>

              </div>

              {/* Duration */}
              <div className="mt-4 flex items-center justify-between">

                <span className="text-xs text-[#777f77]">
                  Duration
                </span>

                <div className="flex items-center gap-2">

                  <button
                    type="button"
                    onClick={() =>
                      setDuration((value) =>
                        Math.max(1, value - 1)
                      )
                    }
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-[#eae1d0] text-sm text-[#596159]"
                  >
                    −
                  </button>

                  <span className="min-w-8 text-center text-xs font-medium text-[#4d554d]">
                    {duration} hr
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      setDuration((value) =>
                        Math.min(3, value + 1)
                      )
                    }
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-[#eae1d0] text-sm text-[#596159]"
                  >
                    +
                  </button>

                </div>

              </div>

              {/* Helper */}
              <p className="mt-3 text-[10px] text-[#8a8378]">
                Tap an available hour to pick a time.
              </p>

              {/* Booking button */}
            <Link
            href={`/reserve?room=${room.id}`}
            className="mt-3 flex w-full items-center justify-center rounded-full bg-[#2e654f] py-2.5 text-xs font-medium text-white transition hover:bg-[#24533f]"
            >
            ▣ &nbsp; Book this room
            </Link>

            </div>

          </aside>

        </div>

      </main>
    </div>
  );
}