"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function ProfilePage() {
  const [atmosphere, setAtmosphere] = useState("Quiet");
  const [groupSize, setGroupSize] = useState(2);

  const [notifications, setNotifications] = useState({
    reminder: true,
    openings: true,
    email: false,
  });

  function toggleNotification(
    key: keyof typeof notifications
  ) {
    setNotifications((current) => ({
      ...current,
      [key]: !current[key],
    }));
  }

  return (
    <div className="min-h-screen bg-[#f5f0e6] text-[#343a35]">
      <Header />

      {/* Breadcrumb */}
      <div className="border-b border-[#e5dfd3] bg-[#eee8dc]">
        <div className="mx-auto max-w-6xl px-6 py-2.5 text-xs text-[#7c776e]">
          ⌂ &nbsp; Home &nbsp;›&nbsp;
          <span className="text-[#4d554d]">
            Profile
          </span>
        </div>
      </div>

      <main className="mx-auto max-w-6xl px-6 py-9">

        <h1 className="text-3xl font-semibold tracking-tight text-[#29372f]">
          User Profile
        </h1>

        {/* Top section */}
        <section className="mt-6 grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">

          {/* User */}
          <div className="rounded-2xl border border-[#e2dbce] bg-[#fffdf8] p-5">

            <div className="flex items-center gap-3">

              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#2e654f] text-base font-semibold text-white">
                MP
              </div>

              <div>
                <h2 className="text-base font-semibold text-[#354039]">
                  Mina Park
                </h2>

                <p className="mt-0.5 text-xs text-[#817b70]">
                  Student
                </p>
              </div>

            </div>

            {/* Statistics */}
            <div className="mt-5 grid grid-cols-2 gap-2">

              {[
                ["6", "Bookings"],
                ["2", "Completed"],
                ["1", "Canceled"],
                ["0", "Favorites"],
              ].map(([value, label]) => (
                <div
                  key={label}
                  className="rounded-xl bg-[#eae1d0] p-4"
                >
                  <p className="text-lg font-semibold text-[#354039]">
                    {value}
                  </p>

                  <p className="mt-1 text-xs text-[#77746b]">
                    {label}
                  </p>
                </div>
              ))}

            </div>
          </div>

          {/* Account details */}
          <div className="rounded-2xl border border-[#e2dbce] bg-[#fffdf8] p-5">

            <div className="flex items-center justify-between">
              <h2 className="text-lg font-medium text-[#354039]">
                Account details
              </h2>

              <button
                type="button"
                className="rounded-full border border-[#ddd5c7] px-4 py-1.5 text-xs text-[#555c55] hover:bg-[#eee8dc]"
              >
                Edit
              </button>
            </div>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">

              <div>
                <p className="text-[10px] font-medium uppercase tracking-wider text-[#8a8378]">
                  Name
                </p>

                <p className="mt-1.5 text-sm text-[#3e473f]">
                  Mina Park
                </p>
              </div>

              <div>
                <p className="text-[10px] font-medium uppercase tracking-wider text-[#8a8378]">
                  Email
                </p>

                <p className="mt-1.5 text-sm text-[#3e473f]">
                  mina.park@university.edu
                </p>
              </div>

              <div>
                <p className="text-[10px] font-medium uppercase tracking-wider text-[#8a8378]">
                  Student ID
                </p>

                <p className="mt-1.5 text-sm text-[#3e473f]">
                  2024-118302
                </p>
              </div>

              <div>
                <p className="text-[10px] font-medium uppercase tracking-wider text-[#8a8378]">
                  Department
                </p>

                <p className="mt-1.5 text-sm text-[#3e473f]">
                  Architecture
                </p>
              </div>

            </div>
          </div>

        </section>

        {/* Preferences + notifications */}
        <section className="mt-5 grid gap-4 lg:grid-cols-2">

          {/* Booking preferences */}
          <div className="rounded-2xl border border-[#e2dbce] bg-[#fffdf8] p-5">

            <h2 className="text-lg font-medium text-[#354039]">
              Booking preferences
            </h2>

            <p className="mt-5 text-[10px] font-medium uppercase tracking-wider text-[#8a8378]">
              Preferred atmosphere
            </p>

            <div className="mt-2 flex flex-wrap gap-2">

              {["Silent", "Quiet", "Collaborative"].map(
                (item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setAtmosphere(item)}
                    className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                      atmosphere === item
                        ? "bg-[#263d32] text-white"
                        : "bg-[#eae1d0] text-[#5d655d]"
                    }`}
                  >
                    {item}
                  </button>
                )
              )}

            </div>

            <p className="mt-5 text-[10px] font-medium uppercase tracking-wider text-[#8a8378]">
              Default group size
            </p>

            <div className="mt-2 flex items-center gap-3">

              <button
                type="button"
                onClick={() =>
                  setGroupSize((size) =>
                    Math.max(1, size - 1)
                  )
                }
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#eae1d0] text-sm"
              >
                −
              </button>

              <span className="text-sm font-medium">
                {groupSize}
              </span>

              <button
                type="button"
                onClick={() =>
                  setGroupSize((size) =>
                    Math.min(10, size + 1)
                  )
                }
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#eae1d0] text-sm"
              >
                +
              </button>

            </div>
          </div>

          {/* Notifications */}
          <div className="rounded-2xl border border-[#e2dbce] bg-[#fffdf8] p-5">

            <h2 className="text-lg font-medium text-[#354039]">
              Notifications
            </h2>

            <div className="mt-5 divide-y divide-[#eee8dc]">

              {[
                ["reminder", "Reminder before my booking"],
                ["openings", "Openings in favorite rooms"],
                ["email", "Also send by email"],
              ].map(([key, label]) => {
                const notificationKey =
                  key as keyof typeof notifications;

                const enabled =
                  notifications[notificationKey];

                return (
                  <div
                    key={key}
                    className="flex items-center justify-between py-3"
                  >
                    <span className="text-sm text-[#555c55]">
                      {label}
                    </span>

                    <button
                      type="button"
                      onClick={() =>
                        toggleNotification(notificationKey)
                      }
                      aria-label={`Toggle ${label}`}
                      className={`relative h-6 w-11 rounded-full transition ${
                        enabled
                          ? "bg-[#2e654f]"
                          : "bg-[#d5d5d1]"
                      }`}
                    >
                      <span
                        className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                          enabled
                            ? "left-6"
                            : "left-1"
                        }`}
                      />
                    </button>
                  </div>
                );
              })}

            </div>
          </div>

        </section>

        {/* Sign out */}
        <div className="mt-6">
          <Link
            href="/"
            className="inline-flex rounded-full border border-[#d8d0c3] px-4 py-2 text-xs font-medium text-[#555c55] transition hover:bg-[#eee8dc]"
          >
            ← &nbsp;Sign out
          </Link>
        </div>

      </main>

      <Footer />
    </div>
  );
}