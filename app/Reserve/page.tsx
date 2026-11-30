"use client";

import Link from "next/link";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";

import Footer from "@/components/Footer";

import {
  rooms,
  dates,
  timeSlots,
  type Room,
} from "@/lib/rooms";
import { addReservation } from "@/lib/reservations";

type Step = 1 | 2 | 3 | 4;

function getEndTime(startTime: string, duration: number): string {
  const match = startTime.match(/^(\d{2}):(\d{2}) (AM|PM)$/);

  if (!match) {
    throw new Error(`Invalid time slot: ${startTime}`);
  }

  const hour = Number(match[1]);
  const minute = Number(match[2]);
  const startHour = (hour % 12) + (match[3] === "PM" ? 12 : 0);
  const totalMinutes = startHour * 60 + minute + duration * 60;
  const endHour = Math.floor(totalMinutes / 60) % 24;
  const endMinute = totalMinutes % 60;
  const period = endHour < 12 ? "AM" : "PM";
  const displayHour = endHour % 12 || 12;

  return `${String(displayHour).padStart(2, "0")}:${String(endMinute).padStart(2, "0")} ${period}`;
}

function ReserveContent() {
  const searchParams = useSearchParams();

  /*
   * Mengambil ID room dari URL.
   *
   * Contoh:
   * /reserve?room=a2
   * /reserve?room=b2
   * /reserve?room=c1
   */
  const roomId = searchParams.get("room") || "a2";

  const roomData: Room = rooms[roomId] ?? rooms.a2;

  const [step, setStep] = useState<Step>(1);
  const [reservationError, setReservationError] = useState<string | null>(null);

  const [people, setPeople] = useState(
    Math.min(2, roomData.capacity)
  );

  const [duration, setDuration] = useState(1);

  const [selectedDate, setSelectedDate] = useState("20");

  const [selectedTimes, setSelectedTimes] = useState<string[]>([]);

  /*
   * Jadwal tersedia berdasarkan:
   * - room yang dipilih
   * - tanggal yang dipilih
   */
  const availableTimes =
    roomData.availability[selectedDate] ?? [];

  const selectedDateData = dates.find(
    (date) => date.date === selectedDate
  );

  /* =====================================================
     NAVIGATION
  ===================================================== */

  const nextStep = () => {
    if (step < 4) {
      setStep((current) => (current + 1) as Step);
    }
  };

  const previousStep = () => {
    if (step > 1) {
      setStep((current) => (current - 1) as Step);
    }
  };

  /* =====================================================
     DATE
  ===================================================== */

  const changeDate = (date: string) => {
    setSelectedDate(date);

    /*
     * Ketika tanggal berubah,
     * waktu yang sebelumnya dipilih dihapus
     * karena jadwal tiap tanggal berbeda.
     */
    setSelectedTimes([]);
  };

  /* =====================================================
     PEOPLE
  ===================================================== */

  const changePeople = (amount: number) => {
    setPeople((current) => {
      const next = current + amount;

      if (next < 1) return 1;

      if (next > roomData.capacity) {
        return roomData.capacity;
      }

      return next;
    });
  };

  /* =====================================================
     DURATION
  ===================================================== */

  const changeDuration = (amount: number) => {
    setDuration((current) => {
      const next = current + amount;

      if (next < 1) return 1;
      if (next > 4) return 4;

      return next;
    });

    /*
     * Setelah durasi berubah,
     * user harus memilih ulang waktu.
     */
    setSelectedTimes([]);
  };

  /* =====================================================
     SELECT TIME
  ===================================================== */

  const selectTime = (startTime: string) => {
    const startIndex = timeSlots.indexOf(startTime);

    if (startIndex === -1) return;

    /*
     * Mengambil slot sesuai durasi.
     *
     * Contoh:
     * duration = 2
     * start = 10:00
     *
     * maka:
     * 10:00 + 11:00
     */
    const selectedSlots = timeSlots.slice(
      startIndex,
      startIndex + duration
    );

    /*
     * Tidak boleh memilih jika slot
     * tidak cukup untuk memenuhi durasi.
     */
    if (selectedSlots.length !== duration) {
      return;
    }

    /*
     * Semua slot harus tersedia
     * untuk room + tanggal tersebut.
     */
    const allAvailable = selectedSlots.every((time) =>
      availableTimes.includes(time)
    );

    if (!allAvailable) {
      return;
    }

    setSelectedTimes(selectedSlots);
  };

  /* =====================================================
     CHECK WHETHER TIME CAN BE SELECTED
  ===================================================== */

  const isTimeDisabled = (time: string) => {
    const startIndex = timeSlots.indexOf(time);

    if (startIndex === -1) return true;

    const selectedSlots = timeSlots.slice(
      startIndex,
      startIndex + duration
    );

    /*
     * Tidak cukup slot sampai akhir jadwal.
     */
    if (selectedSlots.length !== duration) {
      return true;
    }

    /*
     * Jika salah satu slot tidak tersedia,
     * waktu mulai tersebut tidak dapat dipilih.
     */
    const allAvailable = selectedSlots.every((slot) =>
      availableTimes.includes(slot)
    );

    return !allAvailable;
  };

  /* =====================================================
     TIME RANGE
  ===================================================== */

  const getTimeRange = () => {
    if (selectedTimes.length === 0) {
      return "-";
    }

    return `${selectedTimes[0]} – ${getEndTime(selectedTimes[0], duration)}`;
  };

  const confirmReservation = () => {
    if (!selectedDateData || selectedTimes.length === 0) {
      setReservationError("Select a date and available time before confirming.");
      return;
    }

    try {
      addReservation({
        id: crypto.randomUUID(),
        roomId: roomData.id,
        roomName: roomData.name,
        weekday: selectedDateData.day,
        day: selectedDateData.date,
        month: selectedDateData.month,
        timeRange: getTimeRange(),
        people,
      });
    } catch (error) {
      if (!(error instanceof Error)) {
        throw error;
      }

      setReservationError(`Could not save this reservation: ${error.message}`);
      return;
    }

    setReservationError(null);
    setStep(4);
  };

  const hasSelectedTime = selectedTimes.length > 0;

  return (
    <div className="min-h-screen bg-[#f6f0e4] text-[#17352b]">
      {/* BREADCRUMB */}

      <div className="border-b border-[#e5dfd3] bg-[#eee8dc]">
        <div className="mx-auto max-w-6xl px-6 py-2.5 text-xs text-[#7c776e]">
          ⌂ &nbsp; Home &nbsp;›&nbsp; Reservations &nbsp;›&nbsp;

          <span className="text-[#4d554d]">
            {step === 1 && "Reserve a Room"}
            {step === 2 && "Select Date & Time"}
            {step === 3 && "Confirm"}
            {step === 4 && "Successful"}
          </span>
        </div>
      </div>

      {/* MAIN */}

      <main className="mx-auto max-w-6xl px-6 py-9">

        {/* TITLE */}

        <h1 className="text-3xl font-semibold tracking-tight text-[#29372f]">
          Reservations
        </h1>

        {/* STEPPER */}

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <StepIndicator
            number="1"
            label="Reserve a room"
            active={step === 1}
            completed={step > 1}
          />

          <StepIndicator
            number="2"
            label="Select date & time"
            active={step === 2}
            completed={step > 2}
          />

          <StepIndicator
            number="3"
            label="Confirm"
            active={step === 3}
            completed={step > 3}
          />

          <StepIndicator
            number="4"
            label="Successful"
            active={step === 4}
            completed={false}
          />
        </div>

        {/* =================================================
            STEP 1
        ================================================= */}

        {step === 1 && (
          <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_360px]">

            {/* LEFT */}

            <section>

              {/* SELECTED ROOM */}

              <div>
                <label className="mb-2 flex items-center gap-1 text-xs font-medium uppercase tracking-[0.08em] text-[#747c76]">
                  ◉ Room
                </label>

                <div className="flex min-h-10 items-center rounded-md border border-[#ded7ca] bg-white px-3 py-2">
                  <span className="text-sm text-[#36453e]">
                    {roomData.name}
                  </span>
                </div>

                <p className="mt-2 text-xs text-[#8a918c]">
                  Room dipilih dari halaman detail ruang.
                </p>
              </div>

              {/* DATE AND TIME */}

              <div className="mt-6">

                <label className="mb-2 flex items-center gap-1 text-xs font-medium uppercase tracking-[0.08em] text-[#747c76]">
                  ▣ Date & Time
                </label>

                <div className="flex min-h-10 items-center justify-between rounded-md border border-[#ded7ca] bg-white px-3 py-2">

                  {selectedTimes.length > 0 ? (
                    <span className="text-sm text-[#36453e]">
                      {selectedDateData?.day},{" "}
                      {selectedDateData?.date}{" "}
                      {selectedDateData?.month} ·{" "}
                      {getTimeRange()}
                    </span>
                  ) : (
                    <span className="text-sm text-[#969b96]">
                      No date or time chosen yet
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="ml-3 shrink-0 rounded-full border border-[#ddd5c7] px-4 py-1.5 text-xs text-[#3c4c44] transition hover:bg-[#f4efe6]"
                  >
                    Choose
                  </button>

                </div>
              </div>

              {/* PEOPLE + DURATION */}

              <div className="mt-6 flex gap-6">

                {/* PEOPLE */}

                <div>

                  <label className="mb-2 flex items-center gap-1 text-xs font-medium uppercase tracking-[0.08em] text-[#747c76]">
                    ♙ People
                  </label>

                  <div className="flex h-9 items-center gap-3 rounded-full bg-[#ebe3d3] px-2">

                    <button
                      type="button"
                      onClick={() => changePeople(-1)}
                      disabled={people <= 1}
                      className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-sm text-[#68736d] hover:bg-[#f5f0e6] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      −
                    </button>

                    <span className="min-w-5 text-center text-sm">
                      {people}
                    </span>

                    <button
                      type="button"
                      onClick={() => changePeople(1)}
                      disabled={people >= roomData.capacity}
                      className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-sm text-[#68736d] hover:bg-[#f5f0e6] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      +
                    </button>

                  </div>

                  <p className="mt-1 text-xs text-[#8a918c]">
                    Max. {roomData.capacity} people
                  </p>

                </div>

                {/* DURATION */}

                <div>

                  <label className="mb-2 flex items-center gap-1 text-xs font-medium uppercase tracking-[0.08em] text-[#747c76]">
                    ◷ Duration
                  </label>

                  <div className="flex h-9 items-center gap-3 rounded-full bg-[#ebe3d3] px-2">

                    <button
                      type="button"
                      onClick={() => changeDuration(-1)}
                      disabled={duration <= 1}
                      className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-sm text-[#68736d] hover:bg-[#f5f0e6] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      −
                    </button>

                    <span className="min-w-[40px] text-center text-sm">
                      {duration} hr
                    </span>

                    <button
                      type="button"
                      onClick={() => changeDuration(1)}
                      disabled={duration >= 4}
                      className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-sm text-[#68736d] hover:bg-[#f5f0e6] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      +
                    </button>

                  </div>

                </div>

              </div>
            </section>

            {/* ROOM CARD */}

            <RoomSummary
              room={roomData}
              people={people}
              onContinue={nextStep}
            />

          </div>
        )}

        {/* =================================================
            STEP 2
        ================================================= */}

        {step === 2 && (
          <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_360px]">

            <section>

              {/* DATE */}

              <div>

                <label className="mb-2 flex items-center gap-1 text-xs font-medium uppercase tracking-[0.08em] text-[#747c76]">
                  ◷ Choose date
                </label>

                <div className="grid grid-cols-5 gap-2">

                  {dates.map((item) => {
                    const active =
                      selectedDate === item.date;

                    return (
                      <button
                        type="button"
                        key={item.date}
                        onClick={() =>
                          changeDate(item.date)
                        }
                        className={`rounded-lg border px-2 py-3 text-center transition ${
                          active
                            ? "border-[#17352b] bg-[#17352b] text-white"
                            : "border-[#ded7ca] bg-white text-[#435049] hover:border-[#9aafa2]"
                        }`}
                      >

                        <span className="block text-xs">
                          {item.day}
                        </span>

                        <span className="mt-1 block text-lg font-semibold">
                          {item.date}
                        </span>

                        <span className="block text-xs">
                          {item.month}
                        </span>

                      </button>
                    );
                  })}

                </div>
              </div>

              {/* ROOM INFORMATION */}

              <div className="mt-5 rounded-xl bg-[#eaf1eb] px-4 py-3">

                <p className="text-xs font-medium text-[#2c664e]">
                  Selected room
                </p>

                <p className="mt-1 text-sm font-semibold text-[#34433c]">
                  {roomData.name}
                </p>

                <p className="mt-1 text-xs text-[#6f7b74]">
                  {roomData.type} · {roomData.floor}
                </p>

              </div>

              {/* TIME */}

              <div className="mt-7">

                <label className="mb-2 flex items-center gap-1 text-xs font-medium uppercase tracking-[0.08em] text-[#747c76]">
                  ◷ Available time
                </label>

                <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">

                  {timeSlots.map((time) => {

                    const disabled =
                      isTimeDisabled(time);

                    const active =
                      selectedTimes.includes(time);

                    const individuallyUnavailable =
                      !availableTimes.includes(time);

                    return (
                      <button
                        type="button"
                        key={time}
                        disabled={disabled}
                        onClick={() =>
                          selectTime(time)
                        }
                        className={`rounded-md border px-3 py-2.5 text-xs transition ${
                          disabled
                            ? "cursor-not-allowed border-[#ead9d0] bg-[#f5e7e1] text-[#c99a89]"
                            : active
                              ? "border-[#17352b] bg-[#17352b] text-white"
                              : "border-[#ded7ca] bg-white text-[#48564f] hover:border-[#9aafa2]"
                        }`}
                      >
                        {time}

                        {individuallyUnavailable && (
                          <span className="ml-1 text-[9px]">
                            •
                          </span>
                        )}

                      </button>
                    );
                  })}

                </div>
              </div>

              <p className="mt-4 text-xs leading-5 text-[#7e8781]">
                ✓ Green indicates your selected time range.
                Red slots are unavailable for this room
                on the selected date.
              </p>

              {/* SELECTED RANGE */}

              {selectedTimes.length > 0 && (
                <div className="mt-4 rounded-xl bg-[#eaf1eb] px-4 py-3">

                  <p className="text-xs font-medium text-[#2c664e]">
                    Selected time
                  </p>

                  <p className="mt-1 text-sm text-[#34433c]">
                    {getTimeRange()} · {duration}{" "}
                    {duration === 1
                      ? "hour"
                      : "hours"}
                  </p>

                </div>
              )}

              {/* NAVIGATION */}

              <div className="mt-8 flex gap-2">

                <button
                  type="button"
                  onClick={previousStep}
                  className="rounded-full border border-[#d7d0c3] px-5 py-2.5 text-sm text-[#4d5b54] hover:bg-white"
                >
                  ← Back
                </button>

                <button
                  type="button"
                  onClick={nextStep}
                  disabled={!hasSelectedTime}
                  className={`rounded-full px-6 py-2.5 text-sm font-medium ${
                    hasSelectedTime
                      ? "bg-[#2c664e] text-white hover:bg-[#245740]"
                      : "cursor-not-allowed bg-[#d8d5cc] text-[#888a84]"
                  }`}
                >
                  Continue to confirmation →
                </button>

              </div>

            </section>

            {/* SUMMARY */}

            <ReservationSummary
              room={roomData}
              people={people}
              duration={duration}
              selectedDate={selectedDateData}
              selectedTimes={selectedTimes}
            />

          </div>
        )}

        {/* =================================================
            STEP 3
        ================================================= */}

        {step === 3 && (
          <div className="mx-auto mt-8 max-w-[850px]">

            <div className="grid gap-6 md:grid-cols-2">

              {/* DETAILS */}

              <section className="rounded-2xl border border-[#e1dacd] bg-white p-6">

                <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#7c847f]">
                  Reservation details
                </p>

                <h2 className="mt-2 text-lg font-semibold text-[#29372f]">
                  {roomData.name}
                </h2>

                <p className="mt-1 text-sm text-[#7c847f]">
                  {roomData.type} · {roomData.floor}
                </p>

                <div className="my-5 h-px bg-[#ebe5da]" />

                <DetailRow
                  label="Date"
                  value={`${selectedDateData?.day}, ${selectedDateData?.date} ${selectedDateData?.month}`}
                />

                <DetailRow
                  label="Time"
                  value={getTimeRange()}
                />

                <DetailRow
                  label="People"
                  value={`${people} ${
                    people === 1
                      ? "person"
                      : "people"
                  }`}
                />

                <DetailRow
                  label="Duration"
                  value={`${duration} ${
                    duration === 1
                      ? "hour"
                      : "hours"
                  }`}
                />

              </section>

              {/* CONFIRM */}

              <section className="rounded-2xl border border-[#e1dacd] bg-white p-6">

                <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#7c847f]">
                  Before you confirm
                </p>

                <h2 className="mt-2 text-lg font-semibold text-[#29372f]">
                  Ready to reserve?
                </h2>

                <p className="mt-2 text-sm leading-6 text-[#68736d]">
                  Please make sure your room, date, time,
                  and number of people are correct before
                  confirming your reservation.
                </p>

                <div className="mt-5 rounded-xl bg-[#f2ecdf] p-4">

                  <div className="flex gap-3">

                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#dcebe1] text-xs text-[#2c664e]">
                      ✓
                    </span>

                    <p className="text-sm leading-6 text-[#5e6962]">
                      By confirming this reservation, you
                      agree to follow the LOKA room usage
                      rules.
                    </p>

                  </div>

                </div>

                <button
                  type="button"
                  onClick={confirmReservation}
                  className="mt-5 w-full rounded-full bg-[#2c664e] py-2.5 text-sm font-medium text-white hover:bg-[#245740]"
                >
                  Confirm reservation →
                </button>

                {reservationError && (
                  <p className="mt-3 text-sm text-red-700" role="alert">
                    {reservationError}
                  </p>
                )}

                <button
                  type="button"
                  onClick={previousStep}
                  className="mt-2 w-full text-center text-sm text-[#68736d] underline"
                >
                  ← Change date or time
                </button>

              </section>

            </div>

          </div>
        )}

        {/* =================================================
            STEP 4
        ================================================= */}

        {step === 4 && (
          <div className="mx-auto mt-10 max-w-[700px]">

            <section className="rounded-2xl border border-[#e1dacd] bg-white p-8 text-center">

              {/* SUCCESS ICON */}

              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#dcebe1] text-2xl text-[#2c664e]">
                ✓
              </div>

              <h2 className="mt-5 text-2xl font-semibold tracking-tight text-[#29372f]">
                Reservation successful
              </h2>

              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#707a74]">
                Your study room has been reserved
                successfully. We hope you have a productive
                study session at LOKA.
              </p>

              {/* FINAL SUMMARY */}

              <div className="mx-auto mt-6 max-w-md rounded-xl bg-[#f2ecdf] p-5 text-left">

                <div className="flex items-start justify-between border-b border-[#e0d8ca] pb-4">

                  <div>

                    <p className="text-xs uppercase tracking-[0.08em] text-[#858d88]">
                      Room
                    </p>

                    <p className="mt-1 text-sm font-semibold text-[#29372f]">
                      {roomData.name}
                    </p>

                  </div>

                  <span className="rounded-full bg-[#dcebe1] px-3 py-1 text-xs text-[#2c664e]">
                    Confirmed
                  </span>

                </div>

                <div className="mt-4 grid grid-cols-2 gap-5">

                  <DetailRow
                    label="Date"
                    value={`${selectedDateData?.day}, ${selectedDateData?.date} ${selectedDateData?.month}`}
                  />

                  <DetailRow
                    label="Time"
                    value={getTimeRange()}
                  />

                  <DetailRow
                    label="People"
                    value={`${people} ${
                      people === 1
                        ? "person"
                        : "people"
                    }`}
                  />

                  <DetailRow
                    label="Duration"
                    value={`${duration} ${
                      duration === 1
                        ? "hour"
                        : "hours"
                    }`}
                  />

                </div>

              </div>

              {/* ACTIONS */}

              <div className="mt-6 flex flex-col justify-center gap-2 sm:flex-row">

                <Link
                  href="/activity"
                  className="rounded-full bg-[#2c664e] px-6 py-2.5 text-sm text-white hover:bg-[#245740]"
                >
                  View my reservations
                </Link>

                <Link
                  href="/search"
                  className="rounded-full border border-[#d8d1c3] px-6 py-2.5 text-sm text-[#3d4b44] hover:bg-[#f5f0e6]"
                >
                  Find another room
                </Link>

              </div>

            </section>

          </div>
        )}

      </main>

      {/* FOOTER */}

      <Footer />
    </div>
  );
}

/* =====================================================
   STEP INDICATOR
===================================================== */

function StepIndicator({
  number,
  label,
  active,
  completed,
}: {
  number: string;
  label: string;
  active: boolean;
  completed: boolean;
}) {
  return (
    <div
      className={`rounded-full px-3 py-1.5 text-xs transition ${
        active
          ? "bg-[#17352b] text-white"
          : completed
            ? "bg-[#dcebe1] text-[#2c664e]"
            : "bg-[#ebe3d3] text-[#7b827d]"
      }`}
    >
      {number}&nbsp; {label}
    </div>
  );
}

/* =====================================================
   ROOM SUMMARY CARD
===================================================== */

function RoomSummary({
  room,
  people,
  onContinue,
}: {
  room: Room;
  people: number;
  onContinue: () => void;
}) {
  return (
    <aside className="overflow-hidden rounded-2xl border border-[#e1dacd] bg-white">

      <img
        src={room.image}
        alt={room.name}
        className="h-[128px] w-full object-cover"
      />

      <div className="p-5">

        <h2 className="text-sm font-semibold text-[#29372f]">
          {room.name}
        </h2>

        <p className="mt-1 text-sm text-[#7b827d]">
          {room.type} · {room.floor}
        </p>

        <div className="mt-3 flex items-center gap-2">

          <span className="rounded-full bg-[#dcebe1] px-2.5 py-1 text-xs text-[#2c664e]">
            ✓ {room.atmosphere}
          </span>

          <span className="text-xs text-[#78817c]">
            ♙ {people}/{room.capacity} people
          </span>

        </div>

        <div className="mt-3 flex gap-2 text-xs text-[#728079]">
          <span>◉</span>
          <span>☼</span>
          <span>♧</span>
          <span>♿</span>
        </div>

        <button
          type="button"
          onClick={onContinue}
          className="mt-4 w-full rounded-full bg-[#2c664e] py-2.5 text-sm font-medium text-white transition hover:bg-[#245740]"
        >
          Select date & time →
        </button>

      </div>

    </aside>
  );
}

/* =====================================================
   RESERVATION SUMMARY
===================================================== */

function ReservationSummary({
  room,
  people,
  duration,
  selectedDate,
  selectedTimes,
}: {
  room: Room;
  people: number;
  duration: number;
  selectedDate?: {
    day: string;
    date: string;
    month: string;
  };
  selectedTimes: string[];
}) {
  const getSummaryTime = () => {
    if (selectedTimes.length === 0) {
      return "-";
    }

    return `${selectedTimes[0]} – ${getEndTime(selectedTimes[0], duration)}`;
  };

  return (
    <aside className="rounded-2xl border border-[#e1dacd] bg-white p-6">

      <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#7c847f]">
        Selected room
      </p>

      <h2 className="mt-2 text-lg font-semibold text-[#29372f]">
        {room.name}
      </h2>

      <p className="mt-1 text-sm text-[#7b827d]">
        {room.type} · {room.floor}
      </p>

      <div className="my-5 h-px bg-[#ebe5da]" />

      <div className="space-y-4">

        <DetailRow
          label="Date"
          value={
            selectedDate
              ? `${selectedDate.day}, ${selectedDate.date} ${selectedDate.month}`
              : "-"
          }
        />

        <DetailRow
          label="Time"
          value={getSummaryTime()}
        />

        <DetailRow
          label="People"
          value={`${people} ${
            people === 1 ? "person" : "people"
          }`}
        />

        <DetailRow
          label="Duration"
          value={`${duration} ${
            duration === 1 ? "hour" : "hours"
          }`}
        />

      </div>

    </aside>
  );
}

/* =====================================================
   DETAIL ROW
===================================================== */

function DetailRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div>

      <p className="text-xs uppercase tracking-[0.06em] text-[#89918c]">
        {label}
      </p>

      <p className="mt-1 text-sm text-[#34433c]">
        {value}
      </p>

    </div>
  );
}

/* =====================================================
   PAGE
===================================================== */

export default function ReservePage() {
  return (
    <Suspense fallback={null}>
      <ReserveContent />
    </Suspense>
  );
}