"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Footer from "@/components/Footer";
import { getReservations, type Reservation } from "@/lib/reservations";

export default function ActivityPage() {
  const [activeTab, setActiveTab] =
    useState("reservations");
  const [reservations, setReservations] =
    useState<Reservation[] | null>(null);

  useEffect(() => {
    const refreshReservations = () => {
      setReservations(getReservations());
    };

    refreshReservations();
    window.addEventListener("storage", refreshReservations);

    return () => {
      window.removeEventListener("storage", refreshReservations);
    };
  }, []);

  const tabs = [
    {
      id: "reservations",
      label: "My Reservations",
      count: reservations?.length ?? 0,
      icon: "▣",
    },
    {
      id: "history",
      label: "Reservation History",
      icon: "◷",
    },
    {
      id: "favorites",
      label: "Favorite Rooms",
      icon: "♡",
    },
    {
      id: "notifications",
      label: "Notifications",
      count: 4,
      icon: "♧",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f5f0e6] text-[#343a35]">
      {/* Breadcrumb */}
      <div className="border-b border-[#e5dfd3] bg-[#eee8dc]">
        <div className="mx-auto max-w-6xl px-6 py-2.5 text-xs text-[#7c776e]">
          ⌂ &nbsp; Home &nbsp;›&nbsp; My Activities &nbsp;›&nbsp;
          <span className="text-[#4d554d]">
            My Reservations
          </span>
        </div>
      </div>

      <main className="mx-auto max-w-6xl px-6 py-9">

        <h1 className="text-3xl font-semibold tracking-tight text-[#29372f]">
          My Activities
        </h1>

        {/* Tabs */}
        <div className="mt-5 flex flex-wrap gap-2">

          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                activeTab === tab.id
                  ? "bg-[#263d32] text-white"
                  : "bg-[#e9e1d2] text-[#5d655d] hover:bg-[#ded5c5]"
              }`}
            >
              {tab.icon} &nbsp;{tab.label}

              {tab.count !== undefined && (
                <span
                  className={`ml-1.5 rounded-full px-1.5 py-0.5 text-[10px] ${
                    activeTab === tab.id
                      ? "bg-white/20 text-white"
                      : "bg-[#d9cfbd] text-[#586057]"
                  }`}
                >
                  {tab.count}
                </span>
              )}
            </button>
          ))}

        </div>

        {/* Content */}
        <section className="mt-5">

          {activeTab === "reservations" && (
            reservations === null ? (
              <p className="text-sm text-[#817b70]" role="status">
                Loading reservations...
              </p>
            ) : reservations.length > 0 ? (
              <div className="space-y-3">
                {reservations.map((reservation) => (
                <div
                  key={reservation.id}
                  className="flex flex-col gap-4 rounded-xl border border-[#e2dbce] bg-[#fffdf8] p-4 sm:flex-row sm:items-center"
                >

                  {/* Date */}
                  <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-lg bg-[#e8deca]">
                    <span className="text-base font-semibold text-[#354239]">
                      {reservation.day}
                    </span>

                    <span className="text-[10px] text-[#716c63]">
                      {reservation.month.toUpperCase()}
                    </span>
                  </div>

                  {/* Details */}
                  <div className="flex-1">
                    <h2 className="text-sm font-semibold text-[#354039]">
                      {reservation.roomName}
                    </h2>

                    <p className="mt-1 text-xs text-[#817b70]">
                      {reservation.weekday}, {reservation.day} {reservation.month}
                      &nbsp; · &nbsp;
                      ◷ {reservation.timeRange}
                      &nbsp; · &nbsp;
                      ♙ {reservation.people}{" "}
                      {reservation.people === 1 ? "person" : "people"}
                    </p>
                  </div>

                  {/* Button */}
                  <Link
                    href={`/room/${reservation.roomId}`}
                    className="rounded-full border border-[#ddd5c7] px-4 py-2 text-xs font-medium text-[#555c55] transition hover:bg-[#f0ebe2]"
                  >
                    Room details →
                  </Link>

                </div>
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-[#d8d0c3] bg-[#fbf9f3] p-8 text-center">
                <h2 className="text-lg font-semibold text-[#354039]">
                  No reservations yet
                </h2>
                <p className="mt-2 text-sm text-[#817b70]">
                  Confirm a room reservation and it will appear here.
                </p>
                <Link
                  href="/search"
                  className="mt-5 inline-block rounded-full bg-[#2e654f] px-5 py-2.5 text-xs font-medium text-white"
                >
                  Find a room
                </Link>
              </div>
            )
          )}

          {activeTab === "history" && (
            <div className="rounded-xl border border-[#e2dbce] bg-[#fffdf8] p-8 text-center">
              <div className="text-3xl text-[#65806f]">
                ◷
              </div>

              <h2 className="mt-3 text-lg font-semibold text-[#354039]">
                Reservation History
              </h2>

              <p className="mt-2 text-sm text-[#817b70]">
                Your completed reservations will appear here.
              </p>
            </div>
          )}

          {activeTab === "favorites" && (
            <div className="rounded-xl border border-[#e2dbce] bg-[#fffdf8] p-8 text-center">
              <div className="text-3xl text-[#65806f]">
                ♡
              </div>

              <h2 className="mt-3 text-lg font-semibold text-[#354039]">
                Favorite Rooms
              </h2>

              <p className="mt-2 text-sm text-[#817b70]">
                Save your favorite study rooms to find them quickly.
              </p>

              <Link
                href="/search"
                className="mt-5 inline-block rounded-full bg-[#2e654f] px-5 py-2.5 text-xs font-medium text-white"
              >
                Find a room
              </Link>
            </div>
          )}

          {activeTab === "notifications" && (
            <div className="space-y-3">
              {[
                "Room B1 is available again for your preferred time.",
                "Your reservation tomorrow starts at 2:00 PM.",
                "Room A2 has 8 open slots today.",
              ].map((notification) => (
                <div
                  key={notification}
                  className="rounded-xl border border-[#e2dbce] bg-[#fffdf8] p-4"
                >
                  <p className="text-sm text-[#4d554d]">
                    {notification}
                  </p>

                  <p className="mt-2 text-xs text-[#928b80]">
                    Today
                  </p>
                </div>
              ))}
            </div>
          )}

        </section>

      </main>

      <Footer />
    </div>
  );
}