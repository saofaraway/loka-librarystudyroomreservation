"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const rules = [
  {
    icon: "✓",
    text: "Check in within 10 minutes of your start time, or the room is released.",
    type: "good",
  },
  {
    icon: "↻",
    text: "Keep the room capacity even on your booking.",
    type: "good",
  },
  {
    icon: "●",
    text: "Chat and group discussion are welcome in group rooms.",
    type: "good",
  },
  {
    icon: "×",
    text: "No moving furniture out of the room or covering windows.",
    type: "bad",
  },
  {
    icon: "×",
    text: "Maximum 3 hour per booking and 2 bookings per day.",
    type: "bad",
  },
];

const faqs = [
  {
    question: "How far ahead can I book?",
    answer:
      "You can reserve a study room up to 7 days in advance.",
  },
  {
    question: "How do I cancel?",
    answer:
      "Open your reservation from My Activities and choose Cancel Reservation.",
  },
  {
    question: "What if I am late?",
    answer:
      "Your reservation may be released if you do not check in within 10 minutes.",
  },
  {
    question: "Can I book for a group?",
    answer:
      "Yes. Choose the appropriate group size when searching for a room.",
  },
  {
    question: "A room is missing equipment",
    answer:
      "Please contact library staff through the help desk.",
  },
];

export default function HelpPage() {
  const [search, setSearch] = useState("");

  const filteredFaqs = faqs.filter((faq) =>
    faq.question.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#f5f0e6] text-[#343a35]">
      <Header />

      {/* Breadcrumb */}
      <div className="border-b border-[#e5dfd3] bg-[#eee8dc]">
        <div className="mx-auto max-w-6xl px-6 py-2.5 text-xs text-[#7c776e]">
          ⌂ &nbsp; Home &nbsp;›&nbsp;
          <span className="text-[#4d554d]">
            Information & Help
          </span>
        </div>
      </div>

      <main className="mx-auto max-w-6xl px-6 py-9">

        <h1 className="text-3xl font-semibold tracking-tight text-[#29372f]">
          Information & Help
        </h1>

        <p className="mt-2 text-sm text-[#817b70]">
          Everything you need to reserve and use your study room.
        </p>

        {/* Rules */}
        <section className="mt-8">

          <h2 className="text-xl font-semibold text-[#354239]">
            ◉ Room usage rules
          </h2>

          <div className="mt-4 grid gap-3 md:grid-cols-2">

            {rules.map((rule) => (
              <div
                key={rule.text}
                className="flex items-start gap-3 rounded-xl border border-[#e2dbce] bg-[#fffdf8] p-4"
              >
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs ${
                    rule.type === "good"
                      ? "bg-[#dfece4] text-[#397154]"
                      : "bg-[#f2dcd8] text-[#a04b45]"
                  }`}
                >
                  {rule.icon}
                </span>

                <p className="text-sm leading-5 text-[#5d655d]">
                  {rule.text}
                </p>
              </div>
            ))}

          </div>

          <p className="mt-3 text-xs text-[#8a8378]">
            ✓ &nbsp; Do &nbsp;&nbsp;&nbsp; × &nbsp; Don't
          </p>
        </section>

        {/* Hours */}
        <section className="mt-9">

          <h2 className="text-xl font-semibold text-[#354239]">
            ◷ Hours of operation
          </h2>

          <div className="mt-4 overflow-hidden rounded-xl border border-[#e2dbce] bg-[#fffdf8]">

            <table className="w-full text-left text-sm">
              <thead className="bg-[#eae1d0] text-xs uppercase tracking-wider text-[#817b70]">
                <tr>
                  <th className="px-4 py-3">Day</th>
                  <th className="px-4 py-3">Library</th>
                  <th className="px-4 py-3">Study rooms</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#eee8dc]">
                {[
                  ["Monday – Thursday", "8:00 AM – 10:00 PM", "✓ 9 AM – 9 PM"],
                  ["Friday", "8:00 AM – 6:00 PM", "✓ 9 AM – 6 PM"],
                  ["Saturday", "10:00 AM – 6:00 PM", "✓ 10 AM – 5 PM"],
                  ["Sunday", "Closed", "× Closed"],
                ].map((row) => (
                  <tr key={row[0]}>
                    <td className="px-4 py-3 font-medium text-[#4d554d]">
                      {row[0]}
                    </td>

                    <td className="px-4 py-3 text-[#6f766e]">
                      {row[1]}
                    </td>

                    <td className="px-4 py-3 text-[#397154]">
                      {row[2]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

          </div>
        </section>

        {/* FAQ */}
        <section className="mt-9">

          <h2 className="text-xl font-semibold text-[#354239]">
            ◉ Help & FAQ
          </h2>

          {/* Search */}
          <div className="relative mt-4">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8c918a]">
              ⌕
            </span>

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search questions"
              className="w-full rounded-full border border-[#ddd6ca] bg-[#fffdf8] py-3 pl-10 pr-4 text-sm outline-none focus:border-[#46715e] focus:ring-2 focus:ring-[#d9e6df]"
            />
          </div>

          {/* FAQ */}
          <div className="mt-3 overflow-hidden rounded-xl border border-[#e2dbce] bg-[#fffdf8]">

            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group border-b border-[#eee8dc] last:border-0"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-4 text-sm font-medium text-[#4d554d]">
                    {faq.question}

                    <span className="text-[#7d857c] transition group-open:rotate-45">
                      +
                    </span>
                  </summary>

                  <div className="px-4 pb-4 text-sm leading-6 text-[#817b70]">
                    {faq.answer}
                  </div>
                </details>
              ))
            ) : (
              <p className="p-5 text-sm text-[#817b70]">
                No questions found.
              </p>
            )}

          </div>
        </section>

        {/* CTA */}
        <section className="mt-8 flex flex-col gap-4 rounded-xl bg-[#2e654f] p-5 text-white sm:flex-row sm:items-center sm:justify-between">

          <p className="text-sm">
            Still stuck? Ask the front desk on Floor 1 or email help@loka.library.
          </p>

          <Link
            href="/search"
            className="rounded-full bg-[#fffdf8] px-5 py-2.5 text-xs font-medium text-[#2e654f] transition hover:bg-[#eee8dc]"
          >
            Find a room
          </Link>

        </section>

      </main>

      <Footer />
    </div>
  );
}