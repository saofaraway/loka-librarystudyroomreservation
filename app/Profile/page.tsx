"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Footer from "@/components/Footer";
import {
  defaultProfile,
  getProfileSnapshot,
  getServerProfileSnapshot,
  parseProfile,
  saveProfile,
  subscribeToProfile,
  type ProfileData,
} from "@/lib/profile";

type AccountDetails = Pick<
  ProfileData,
  "name" | "email" | "studentId" | "department"
>;

function getAccountDetails(profile: ProfileData): AccountDetails {
  return {
    name: profile.name,
    email: profile.email,
    studentId: profile.studentId,
    department: profile.department,
  };
}

export default function ProfilePage() {
  const storedProfile = useSyncExternalStore(
    subscribeToProfile,
    getProfileSnapshot,
    getServerProfileSnapshot
  );
  const profile = useMemo(
    () => storedProfile === null
      ? defaultProfile
      : parseProfile(storedProfile),
    [storedProfile]
  );
  const [draftAccount, setDraftAccount] =
    useState<AccountDetails>(() => getAccountDetails(defaultProfile));
  const [isEditing, setIsEditing] = useState(false);
  const [profileError, setProfileError] = useState<string | null>(null);

  function persistProfile(updatedProfile: ProfileData): boolean {
    try {
      saveProfile(updatedProfile);
    } catch (error) {
      if (!(error instanceof Error)) {
        throw error;
      }

      setProfileError(`Could not save profile: ${error.message}`);
      return false;
    }

    setProfileError(null);
    return true;
  }

  function handleSaveProfile() {
    if (persistProfile({ ...profile, ...draftAccount })) {
      setIsEditing(false);
    }
  }

  function handleCancelEdit() {
    setDraftAccount(getAccountDetails(profile));
    setIsEditing(false);
  }

  function updateProfile(updates: Partial<ProfileData>) {
    persistProfile({ ...profile, ...updates });
  }

  function toggleNotification(
    key: keyof ProfileData["notifications"]
  ) {
    updateProfile({
      notifications: {
        ...profile.notifications,
        [key]: !profile.notifications[key],
      },
    });
  }

  return (
    <div className="min-h-screen bg-[#f5f0e6] text-[#343a35]">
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
        {profileError && (
          <p
            className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            role="alert"
          >
            {profileError}
          </p>
        )}

        <h1 className="text-3xl font-semibold tracking-tight text-[#29372f]">
          Profile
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
                  {profile.name}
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

              {!isEditing && (
                <button
                  type="button"
                  onClick={() => {
                    setDraftAccount(getAccountDetails(profile));
                    setIsEditing(true);
                  }}
                  className="rounded-full border border-[#ddd5c7] px-4 py-1.5 text-xs text-[#555c55] transition hover:bg-[#eee8dc]"
                >
                  Edit
                </button>
              )}
            </div>

            {isEditing ? (
              /* Edit form */
              <div className="mt-5 space-y-4">
                {/* Name */}
                <div>
                  <label
                    htmlFor="profile-name"
                    className="text-[10px] font-medium uppercase tracking-wider text-[#8a8378]"
                  >
                    Name
                  </label>

                  <input
                    id="profile-name"
                    type="text"
                    value={draftAccount.name}
                    onChange={(e) =>
                      setDraftAccount((current) => ({
                        ...current,
                        name: e.target.value,
                      }))
                    }
                    className="mt-1.5 w-full rounded-xl border border-[#ddd5c7] bg-[#fffdf8] px-3 py-2.5 text-sm text-[#3e473f] outline-none transition focus:border-[#46715e] focus:ring-2 focus:ring-[#d9e6df]"
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="profile-email"
                    className="text-[10px] font-medium uppercase tracking-wider text-[#8a8378]"
                  >
                    Email
                  </label>

                  <input
                    id="profile-email"
                    type="email"
                    value={draftAccount.email}
                    onChange={(e) =>
                      setDraftAccount((current) => ({
                        ...current,
                        email: e.target.value,
                      }))
                    }
                    className="mt-1.5 w-full rounded-xl border border-[#ddd5c7] bg-[#fffdf8] px-3 py-2.5 text-sm text-[#3e473f] outline-none transition focus:border-[#46715e] focus:ring-2 focus:ring-[#d9e6df]"
                  />
                </div>

                {/* Student ID */}
                <div>
                  <label
                    htmlFor="profile-student-id"
                    className="text-[10px] font-medium uppercase tracking-wider text-[#8a8378]"
                  >
                    Student ID
                  </label>

                  <input
                    id="profile-student-id"
                    type="text"
                    value={draftAccount.studentId}
                    onChange={(e) =>
                      setDraftAccount((current) => ({
                        ...current,
                        studentId: e.target.value,
                      }))
                    }
                    className="mt-1.5 w-full rounded-xl border border-[#ddd5c7] bg-[#fffdf8] px-3 py-2.5 text-sm text-[#3e473f] outline-none transition focus:border-[#46715e] focus:ring-2 focus:ring-[#d9e6df]"
                  />
                </div>

                {/* Department */}
                <div>
                  <label
                    htmlFor="profile-department"
                    className="text-[10px] font-medium uppercase tracking-wider text-[#8a8378]"
                  >
                    Department
                  </label>

                  <input
                    id="profile-department"
                    type="text"
                    value={draftAccount.department}
                    onChange={(e) =>
                      setDraftAccount((current) => ({
                        ...current,
                        department: e.target.value,
                      }))
                    }
                    className="mt-1.5 w-full rounded-xl border border-[#ddd5c7] bg-[#fffdf8] px-3 py-2.5 text-sm text-[#3e473f] outline-none transition focus:border-[#46715e] focus:ring-2 focus:ring-[#d9e6df]"
                  />
                </div>

                {/* Actions */}
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={handleCancelEdit}
                    className="rounded-full border border-[#d8d0c3] px-4 py-2 text-xs font-medium text-[#555c55] transition hover:bg-[#eee8dc]"
                  >
                    Cancel
                  </button>

                  <button
                    type="button"
                    onClick={handleSaveProfile}
                    className="rounded-full bg-[#2e654f] px-4 py-2 text-xs font-medium text-white transition hover:bg-[#24533f]"
                  >
                    Save Changes
                  </button>
                </div>
              </div>
            ) : (
              /* Normal account details */
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-wider text-[#8a8378]">
                    Name
                  </p>

                  <p className="mt-1.5 text-sm text-[#3e473f]">
                    {profile.name}
                  </p>
                </div>

                <div>
                  <p className="text-[10px] font-medium uppercase tracking-wider text-[#8a8378]">
                    Email
                  </p>

                  <p className="mt-1.5 text-sm text-[#3e473f]">
                    {profile.email}
                  </p>
                </div>

                <div>
                  <p className="text-[10px] font-medium uppercase tracking-wider text-[#8a8378]">
                    Student ID
                  </p>

                  <p className="mt-1.5 text-sm text-[#3e473f]">
                    {profile.studentId}
                  </p>
                </div>

                <div>
                  <p className="text-[10px] font-medium uppercase tracking-wider text-[#8a8378]">
                    Department
                  </p>

                  <p className="mt-1.5 text-sm text-[#3e473f]">
                    {profile.department}
                  </p>
                </div>
              </div>
            )}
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
              {[
                "Silent",
                "Quiet",
                "Collaborative",
              ].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => updateProfile({ atmosphere: item })}
                  className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                    profile.atmosphere === item
                      ? "bg-[#263d32] text-white"
                      : "bg-[#eae1d0] text-[#5d655d]"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <p className="mt-5 text-[10px] font-medium uppercase tracking-wider text-[#8a8378]">
              Default group size
            </p>

            <div className="mt-2 flex items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  updateProfile({
                    groupSize: Math.max(1, profile.groupSize - 1),
                  })
                }
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#eae1d0] text-sm"
              >
                −
              </button>

              <span className="text-sm font-medium">
                {profile.groupSize}
              </span>

              <button
                type="button"
                onClick={() =>
                  updateProfile({
                    groupSize: Math.min(10, profile.groupSize + 1),
                  })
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
                [
                  "reminder",
                  "Reminder before my booking",
                ],
                [
                  "openings",
                  "Openings in favorite rooms",
                ],
                [
                  "email",
                  "Also send by email",
                ],
              ].map(([key, label]) => {
                const notificationKey =
                  key as keyof ProfileData["notifications"];

                const enabled =
                  profile.notifications[notificationKey];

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
                        toggleNotification(
                          notificationKey
                        )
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