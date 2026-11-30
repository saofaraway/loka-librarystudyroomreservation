"use client";

import { useEffect, useMemo, useState } from "react";
import RoomCard from "@/components/RoomCard";
import Button from "@/components/Button";
import Footer from "@/components/Footer";
import SearchBar from "@/components/SearchBar";
import RoomSkeleton from "@/components/RoomSkeleton";

interface Room {
  id: string;
  image: string;
  name: string;
  type: string;
  capacity: string;
  capacityNumber: number;
  isAvailable: boolean;
  detailLink: string;
  floor: string;
  activity: string[];
  atmosphere: string[];
  amenities: string[];
  date: string[];
  time: string[];
  openSlots: number;
  recommendation: string;
}

const rooms: Room[] = [
  {
    id: "a2",
    image: "/rooms/room-a2.jpg",
    name: "Room A2 · Quiet Pair",
    type: "Small room",
    capacity: "2–3 people",
    capacityNumber: 3,
    isAvailable: true,
    detailLink: "/room/a2",
    floor: "Floor 1",
    activity: ["Solo focus", "Exam revision"],
    atmosphere: ["Quiet"],
    amenities: ["Fast Wi-Fi", "Power outlets"],
    date: ["Today", "21 Sat", "22 Sun"],
    time: ["Any time", "Morning", "Afternoon"],
    openSlots: 8,
    recommendation: "Most open slots",
  },

  {
    id: "b2",
    image: "/rooms/room-b2.jpg",
    name: "Room B2 · Garden View",
    type: "Group room",
    capacity: "3–5 people",
    capacityNumber: 5,
    isAvailable: true,
    detailLink: "/room/b2",
    floor: "Floor 2",
    activity: ["Group project", "Brainstorming"],
    atmosphere: ["Collaborative"],
    amenities: ["Fast Wi-Fi", "Whiteboard", "Natural light"],
    date: ["Today", "21 Sat", "22 Sun", "23 Mon"],
    time: ["Any time", "Afternoon"],
    openSlots: 8,
    recommendation: "Great for groups",
  },

  {
    id: "c1",
    image: "/rooms/room-c1.jpg",
    name: "Room C1 · Presentation Lab",
    type: "Presentation room",
    capacity: "6–10 people",
    capacityNumber: 10,
    isAvailable: false,
    detailLink: "/room/c1",
    floor: "Floor 3",
    activity: ["Presentation practice", "Group project"],
    atmosphere: ["Collaborative"],
    amenities: ["Fast Wi-Fi", "Display screen", "Whiteboard"],
    date: ["Today", "21 Sat", "24 Tue"],
    time: ["Afternoon", "Evening"],
    openSlots: 0,
    recommendation: "Popular pick",
  },

  {
    id: "d1",
    image: "/rooms/room-d1.jpg",
    name: "Room D1 · Reading Nook",
    type: "Individual room",
    capacity: "1–2 people",
    capacityNumber: 2,
    isAvailable: true,
    detailLink: "/room/d1",
    floor: "Floor 1",
    activity: ["Solo focus", "Exam revision"],
    atmosphere: ["Quiet", "Silent"],
    amenities: ["Fast Wi-Fi", "Natural light"],
    date: ["Today", "22 Sun", "23 Mon"],
    time: ["Morning", "Afternoon"],
    openSlots: 5,
    recommendation: "Best for focus",
  },
];

export default function SearchPage() {
  /* =========================
     FILTER STATES
  ========================= */

  const [isLoading, setIsLoading] = useState(true);

  const [searchQuery, setSearchQuery] = useState("");

  const [activity, setActivity] = useState("All");

  const [selectedDate, setSelectedDate] = useState("Today");

  const [selectedTime, setSelectedTime] = useState("Any time");

  const [atmosphere, setAtmosphere] = useState("All");

  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);

  const [groupSize, setGroupSize] = useState(1);

  /* =========================
     FILTER OPTIONS
  ========================= */

  useEffect(() => {
  const timer = setTimeout(() => {
    setIsLoading(false);
  }, 600);

  return () => clearTimeout(timer);
}, []);

  const activities = [
    "All",
    "Solo focus",
    "Group project",
    "Presentation practice",
    "Brainstorming",
    "Exam revision",
  ];

  const dates = [
    "Today",
    "21 Sat",
    "22 Sun",
    "23 Mon",
    "24 Tue",
    "25 Wed",
    "26 Thu",
  ];

  const times = [
    "Any time",
    "Morning",
    "Afternoon",
    "Evening",
  ];

  const atmospheres = [
    "All",
    "Silent",
    "Quiet",
    "Collaborative",
  ];

  const amenities = [
    "Fast Wi-Fi",
    "Power outlets",
    "Display screen",
    "Whiteboard",
    "Natural light",
    "Step-free access",
  ];

  /* =========================
     AMENITY TOGGLE
  ========================= */

  function toggleAmenity(amenity: string) {
    setSelectedAmenities((current) =>
      current.includes(amenity)
        ? current.filter((item) => item !== amenity)
        : [...current, amenity]
    );
  }

  /* =========================
     FILTER ROOMS
  ========================= */

  const filteredRooms = useMemo(() => {
    return rooms.filter((room) => {

      // Search
      const matchesSearch =
        room.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        room.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
        room.atmosphere.some((item) =>
          item.toLowerCase().includes(searchQuery.toLowerCase())
        );

      // Activity
      const matchesActivity =
        activity === "All" ||
        room.activity.includes(activity);

      // Date
      const matchesDate =
        !selectedDate ||
        room.date.includes(selectedDate);

      // Time
      const matchesTime =
        selectedTime === "Any time" ||
        room.time.includes(selectedTime);

      // Atmosphere
      const matchesAtmosphere =
        atmosphere === "All" ||
        room.atmosphere.includes(atmosphere);

      // Group size
      const matchesGroupSize =
        room.capacityNumber >= groupSize;

      // Amenities
      const matchesAmenities =
        selectedAmenities.length === 0 ||
        selectedAmenities.every((item) =>
          room.amenities.includes(item)
        );

      return (
        matchesSearch &&
        matchesActivity &&
        matchesDate &&
        matchesTime &&
        matchesAtmosphere &&
        matchesGroupSize &&
        matchesAmenities
      );
    });
  }, [
    searchQuery,
    activity,
    selectedDate,
    selectedTime,
    atmosphere,
    selectedAmenities,
    groupSize,
  ]);

  /* =========================
     RESET FILTER
  ========================= */

  function resetFilters() {
    setSearchQuery("");
    setActivity("All");
    setSelectedDate("Today");
    setSelectedTime("Any time");
    setAtmosphere("All");
    setSelectedAmenities([]);
    setGroupSize(1);
  }

  /* =========================
     RECOMMENDATION CLICK
  ========================= */

  function applyRecommendation(room: Room) {
    if (room.activity.length > 0) {
      setActivity(room.activity[0]);
    }

    if (room.atmosphere.length > 0) {
      setAtmosphere(room.atmosphere[0]);
    }

    setGroupSize(Math.min(room.capacityNumber, 10));
  }

  return (
    <div className="min-h-screen bg-[#f5f0e6] text-[#343a35]">

      {/* =====================================
          BREADCRUMBS
      ===================================== */}

      <div className="border-b border-[#e5dfd3] bg-[#eee8dc]">
        <div className="mx-auto max-w-6xl px-6 py-2.5 text-xs text-[#7c776e]">
          ⌂ &nbsp; Home &nbsp;›&nbsp; Find a Room &nbsp;›&nbsp;
          <span className="text-[#4d554d]">
            Results
          </span>
        </div>
      </div>

      {/* =====================================
          MAIN CONTENT
      ===================================== */}

      <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">

        {/* =====================================
            TITLE
        ===================================== */}

        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-[#29372f]">
            Find a Room
            </h1>
        </div>

        {/* =====================================
            SEARCH BAR + GROUP SIZE
        ===================================== */}

        <div className="mt-4 flex flex-col gap-3 md:flex-row">

          {/* Search */}
          <div className="relative flex-1">

            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8c918a]">
              ⌕
            </span>

            <SearchBar onSearchChange={setSearchQuery} />

          </div>

          {/* Group Size */}
          <div className="flex items-center justify-between gap-3 rounded-full border border-[#ded8cd] bg-[#fffdf8] px-4 py-2 text-xs">

            <span className="text-[#686d67]">
              ♙&nbsp; Group size
            </span>

            <button
              type="button"
              onClick={() =>
                setGroupSize((size) => Math.max(1, size - 1))
              }
              className="flex h-6 w-6 items-center justify-center rounded-full bg-[#e7e0d3] text-[#555b55] hover:bg-[#ddd5c6]"
            >
              −
            </button>

            <span className="min-w-4 text-center font-medium">
              {groupSize}
            </span>

            <button
              type="button"
              onClick={() =>
                setGroupSize((size) => Math.min(10, size + 1))
              }
              className="flex h-6 w-6 items-center justify-center rounded-full bg-[#e7e0d3] text-[#555b55] hover:bg-[#ddd5c6]"
            >
              +
            </button>

          </div>

        </div>

        {/* =====================================
            FILTER PANEL
        ===================================== */}

        <section className="mt-4 rounded-xl border border-[#e4ded2] bg-[#fbf9f3] p-4">

          {/* Activity */}
          <div className="flex flex-col gap-2 md:flex-row md:items-center">

            <span className="w-28 text-xs font-medium uppercase tracking-wider text-[#817b70]">
            Search by activity
            </span>

            <div className="flex flex-wrap gap-2">

              {activities.slice(1).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() =>
                    setActivity(
                      activity === item ? "All" : item
                    )
                  }
                  className={`rounded-full border px-3 py-1.5 text-xs transition ${
                    activity === item
                      ? "border-[#315f4c] bg-[#315f4c] text-white"
                      : "border-[#ddd6ca] bg-white text-[#5c625c] hover:bg-[#f1ece3]"
                  }`}
                >
                  {item}
                </button>
              ))}

            </div>
          </div>

          {/* Date */}
          <div className="mt-4 flex flex-col gap-2 md:flex-row md:items-center">

            <span className="w-28 text-[9px] font-medium uppercase tracking-wider text-[#817b70]">
              Date
            </span>

            <div className="flex flex-wrap gap-2">

              {dates.map((date) => (
                <button
                  key={date}
                  type="button"
                  onClick={() => setSelectedDate(date)}
                  className={`rounded-full border px-3 py-1.5 text-[10px] transition ${
                    selectedDate === date
                      ? "border-[#315f4c] bg-[#315f4c] text-white"
                      : "border-[#ddd6ca] bg-white text-[#5c625c] hover:bg-[#f1ece3]"
                  }`}
                >
                  {date}
                </button>
              ))}

            </div>
          </div>

          {/* Available at */}
          <div className="mt-4 flex flex-col gap-2 md:flex-row md:items-center">

            <span className="w-28 text-[9px] font-medium uppercase tracking-wider text-[#817b70]">
              Available at
            </span>

            <div className="flex flex-wrap gap-2">

              {times.map((time) => (
                <button
                  key={time}
                  type="button"
                  onClick={() => setSelectedTime(time)}
                  className={`rounded-full border px-3 py-1.5 text-[10px] transition ${
                    selectedTime === time
                      ? "border-[#315f4c] bg-[#315f4c] text-white"
                      : "border-[#ddd6ca] bg-white text-[#5c625c] hover:bg-[#f1ece3]"
                  }`}
                >
                  {time}
                </button>
              ))}

            </div>
          </div>

          {/* Atmosphere */}
          <div className="mt-4 flex flex-col gap-2 md:flex-row md:items-center">

            <span className="w-28 text-[9px] font-medium uppercase tracking-wider text-[#817b70]">
              Atmosphere
            </span>

            <div className="flex flex-wrap gap-2">

              {atmospheres.slice(1).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() =>
                    setAtmosphere(
                      atmosphere === item ? "All" : item
                    )
                  }
                  className={`rounded-full border px-3 py-1.5 text-[10px] transition ${
                    atmosphere === item
                      ? "border-[#315f4c] bg-[#315f4c] text-white"
                      : "border-[#ddd6ca] bg-white text-[#5c625c] hover:bg-[#f1ece3]"
                  }`}
                >
                  {item}
                </button>
              ))}

            </div>
          </div>

          {/* Amenities */}
          <div className="mt-4 flex flex-col gap-2 md:flex-row md:items-start">

            <span className="w-28 pt-1 text-[9px] font-medium uppercase tracking-wider text-[#817b70]">
              Amenities
            </span>

            <div className="flex flex-wrap gap-2">

              {amenities.map((amenity) => (
                <button
                  key={amenity}
                  type="button"
                  onClick={() => toggleAmenity(amenity)}
                  className={`rounded-full border px-3 py-1.5 text-[10px] transition ${
                    selectedAmenities.includes(amenity)
                      ? "border-[#315f4c] bg-[#315f4c] text-white"
                      : "border-[#ddd6ca] bg-white text-[#5c625c] hover:bg-[#f1ece3]"
                  }`}
                >
                  {amenity}
                </button>
              ))}

            </div>
          </div>

          {/* Reset */}
          <div className="mt-4 flex justify-end">
            <Button
              label="Reset filters"
              variant="secondary"
              onClick={resetFilters}
            />
          </div>

        </section>

        {/* =====================================
            RECOMMENDATIONS
        ===================================== */}

        <section className="mt-7">

          <div className="mb-3 flex items-center gap-2">
            <span className="text-[#c16b43]">✧</span>

            <h2 className="text-lg font-semibold text-[#354039]">
            Room recommendations
            </h2>
          </div>

          <div className="grid gap-3 md:grid-cols-3">

            {rooms.slice(0, 3).map((room) => (
              <button
                key={room.id}
                type="button"
                onClick={() => applyRecommendation(room)}
                className="group rounded-xl bg-[#2e654f] p-4 text-left text-white transition hover:-translate-y-0.5 hover:bg-[#285b47] hover:shadow-md"
              >

                <p className="text-[10px] font-medium uppercase tracking-widest text-[#c6d8ce]">
                {room.recommendation}
                </p>

                <h3 className="mt-2 text-lg font-semibold">
                {room.name}
                </h3>

                <div className="mt-2 flex gap-3 text-xs text-[#d4e2db]">
                  <span>♙ {room.capacity}</span>
                  <span>⌁ {room.openSlots} slots</span>
                </div>

                <p className="mt-3 text-[9px] text-[#c4d7cd] opacity-0 transition group-hover:opacity-100">
                  Click to apply recommendation →
                </p>

              </button>
            ))}

          </div>

        </section>

        {/* =====================================
            SEARCH RESULTS HEADER
        ===================================== */}

        <section className="mt-7">

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

            <div>
              <h2 className="text-lg font-semibold text-[#354039]">
                Search results
                <span className="ml-1 text-xs font-normal text-[#8a8378]">
                    ({filteredRooms.length})
                </span>
                </h2>
            </div>

            {/* View switch */}
            <div className="flex rounded-full border border-[#ddd6ca] bg-[#e9e3d8] p-1 text-[10px]">

              <button
                type="button"
                className="rounded-full bg-[#263d32] px-3 py-1.5 text-white"
              >
                ☷&nbsp; List of rooms
              </button>

              <button
                type="button"
                className="rounded-full px-3 py-1.5 text-[#696d67]"
              >
                ◫&nbsp; Library map
              </button>

            </div>

          </div>

          {/* =====================================
              ROOM CARD GRID
          ===================================== */}

          {filteredRooms.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {isLoading ? (
                    <>
                    <RoomSkeleton />
                    <RoomSkeleton />
                    <RoomSkeleton />
                    <RoomSkeleton />
                    </>
                ) : (
                    filteredRooms.map((room) => (
                    <RoomCard
                        key={room.id}
                        image={room.image}
                        name={room.name}
                        type={room.type}
                        capacity={room.capacity}
                        isAvailable={room.isAvailable}
                        detailLink={room.detailLink}
                        openSlots={room.openSlots}
                        floor={room.floor}
                    />
                    ))
                )}
                </div>
          ) : (
            <div className="mt-4 rounded-xl border border-dashed border-[#d8d0c3] bg-[#fbf9f3] p-10 text-center">

              <p className="text-lg font-semibold text-[#354039]">
                No rooms found
                </p>

              <p className="mt-1 text-xs text-[#817b70]">
                Try changing your filters or search keywords.
              </p>

              <div className="mt-4">
                <Button
                  label="Reset filters"
                  variant="secondary"
                  onClick={resetFilters}
                />
              </div>

            </div>
          )}

        </section>

      </main>
      <Footer />
    </div>
  );
}