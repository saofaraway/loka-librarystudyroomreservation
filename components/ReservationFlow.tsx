"use client";

import Link from "next/link";
import { useState } from "react";
import { rooms } from "@/components/rooms";

const steps = ["Reserve a room", "Select date & time", "Confirm", "Successful"];
const dates = [
  { day: "Fri", date: 20 },
  { day: "Sat", date: 21 },
  { day: "Sun", date: 22 },
  { day: "Mon", date: 23 },
  { day: "Tue", date: 24 },
  { day: "Wed", date: 25 },
  { day: "Thu", date: 26 },
];
const times = ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM", "6:00 PM", "7:00 PM", "8:00 PM"];

export default function ReservationFlow() {
  const [step, setStep] = useState(0);
  const [roomSlug, setRoomSlug] = useState<string>(rooms[0].slug);
  const [date, setDate] = useState(23);
  const [time, setTime] = useState("10:00 AM");
  const [people, setPeople] = useState(2);
  const [duration, setDuration] = useState(1);
  const room = rooms.find((item) => item.slug === roomSlug) ?? rooms[0];
  const dateLabel = dates.find((item) => item.date === date);

  return (
    <>
      <div className="page-heading">
        <h1>Reservations</h1>
      </div>
      <div className="stepper" aria-label="Reservation progress">
        {steps.map((label, index) => (
          <span
            className={`step-pill${index === step ? " is-current" : index < step ? " is-done" : ""}`}
            key={label}
          >
            {index < step ? "✓" : index + 1} &nbsp;{label}
          </span>
        ))}
      </div>

      {step === 0 && (
        <div className="reservation-layout">
          <section className="reservation-form">
            <div className="form-field">
              <label className="field-label" htmlFor="room-select">◉ &nbsp;Room</label>
              <select
                className="form-select"
                id="room-select"
                value={roomSlug}
                onChange={(event) => setRoomSlug(event.target.value)}
              >
                {rooms.map((option) => (
                  <option key={option.slug} value={option.slug}>{option.name} — {option.capacity}</option>
                ))}
              </select>
            </div>
            <div className="form-field">
              <span className="field-label">▣ &nbsp;Date & time</span>
              <button className="form-control" onClick={() => setStep(1)} type="button" style={{ textAlign: "left" }}>
                No date or time chosen yet <span style={{ float: "right" }}>Choose →</span>
              </button>
            </div>
            <div className="button-row">
              <div>
                <span className="field-label">♧ &nbsp;People</span>
                <div className="counter">
                  <button aria-label="Remove one person" onClick={() => setPeople(Math.max(1, people - 1))} type="button">−</button>
                  <strong>{people}</strong>
                  <button aria-label="Add one person" onClick={() => setPeople(Math.min(10, people + 1))} type="button">+</button>
                </div>
              </div>
              <div>
                <span className="field-label">◷ &nbsp;Duration</span>
                <div className="counter">
                  <button aria-label="Shorten reservation" onClick={() => setDuration(Math.max(1, duration - 1))} type="button">−</button>
                  <strong>{duration} hr</strong>
                  <button aria-label="Extend reservation" onClick={() => setDuration(Math.min(3, duration + 1))} type="button">+</button>
                </div>
              </div>
            </div>
          </section>

          <aside className="reservation-form reservation-summary">
            <div className="room-art summary-room-art" aria-hidden="true">
              <span className="room-art-window" /><span className="room-art-lamp" /><span className="room-art-table" /><span className="room-art-plant" />
            </div>
            <h2>{room.name}</h2>
            <p>{room.type} · {room.floor}</p>
            <div className="summary-facts">
              <span className="tag">✦ {room.atmosphere}</span><span>{room.capacity}</span>
            </div>
            <button className="button button-primary" onClick={() => setStep(1)} type="button">
              Select date & time <span aria-hidden="true">→</span>
            </button>
          </aside>
        </div>
      )}

      {step === 1 && (
        <div className="reservation-layout">
          <section className="reservation-form">
            <span className="field-label">▣ &nbsp;Date</span>
            <div className="date-grid">
              {dates.map((item) => (
                <button
                  aria-pressed={date === item.date}
                  className={`date-option${date === item.date ? " is-selected" : ""}`}
                  key={item.date}
                  onClick={() => setDate(item.date)}
                  type="button"
                >
                  <span>{item.day}</span><span>{item.date}</span>
                </button>
              ))}
            </div>
            <span className="field-label">◷ &nbsp;Start time</span>
            <div className="time-grid">
              {times.map((item, index) => {
                const unavailable = [0, 4, 5, 6, 7].includes(index);
                return (
                  <button
                    aria-pressed={time === item}
                    className={`time-option${time === item ? " is-selected" : ""}`}
                    disabled={unavailable}
                    key={item}
                    onClick={() => setTime(item)}
                    type="button"
                  >
                    {unavailable ? "× " : time === item ? "✓ " : ""}{item}
                  </button>
                );
              })}
            </div>
            <div className="reservation-actions">
              <button className="button button-secondary" onClick={() => setStep(0)} type="button">← Back</button>
              <button className="button button-primary" onClick={() => setStep(2)} type="button">Continue →</button>
            </div>
          </section>
          <aside className="reservation-form">
            <span className="eyebrow">YOUR SELECTION</span>
            <h2 style={{ marginTop: 12, fontSize: 21 }}>{room.name}</h2>
            <p className="muted" style={{ fontSize: 11 }}>{people} people · {duration} hr</p>
            <p style={{ margin: "15px 0 0", fontSize: 11 }}>
              {dateLabel?.day}, November {date}<br />{time} – {time === "10:00 AM" ? "11:00 AM" : "12:00 PM"}
            </p>
          </aside>
        </div>
      )}

      {step === 2 && (
        <section className="success-panel">
          <h2 className="serif">Confirm reservation</h2>
          <div className="summary-table">
            <div className="summary-row"><span>◉ &nbsp;Room</span><span>{room.name} · {room.floor}</span></div>
            <div className="summary-row"><span>▣ &nbsp;Date</span><span>{dateLabel?.day}, November {date}</span></div>
            <div className="summary-row"><span>◷ &nbsp;Time</span><span>{time} – {time === "10:00 AM" ? "11:00 AM" : "12:00 PM"}</span></div>
            <div className="summary-row"><span>♧ &nbsp;People</span><span>{people} of {room.capacity.split("–")[1]?.split(" ")[0] ?? 3}</span></div>
          </div>
          <p className="confirmation-note">Rooms are released if you have not checked in within 10 minutes. You can cancel any time under My Activities.</p>
          <div className="button-row" style={{ justifyContent: "center", marginTop: 18 }}>
            <button className="button button-secondary" onClick={() => setStep(1)} type="button">← Edit</button>
            <button className="button button-secondary" onClick={() => setStep(0)} type="button">× Discard</button>
            <button className="button button-primary" onClick={() => setStep(3)} type="button">✓ Confirm reservation</button>
          </div>
        </section>
      )}

      {step === 3 && (
        <section className="success-panel">
          <div className="success-mark" aria-hidden="true">✓</div>
          <h1>Reservation successful</h1>
          <p>Confirmation sent. Check in within 10 minutes of your start time.</p>
          <div className="summary-table">
            <div className="summary-row"><span>◉ &nbsp;Room</span><span>{room.name} · {room.floor}</span></div>
            <div className="summary-row"><span>▣ &nbsp;Date</span><span>{dateLabel?.day}, November {date}</span></div>
            <div className="summary-row"><span>◷ &nbsp;Time</span><span>{time} – {time === "10:00 AM" ? "11:00 AM" : "12:00 PM"}</span></div>
            <div className="summary-row"><span>♧ &nbsp;People</span><span>{people} people</span></div>
          </div>
          <div className="button-row">
            <Link className="button button-secondary" href="/">Back to home</Link>
            <Link className="button button-primary" href="/activity">View reservation details →</Link>
          </div>
        </section>
      )}
    </>
  );
}
