import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const activities = [
  {
    icon: "▣",
    title: "Solo focus",
    description: "Quiet rooms for reading and individual work.",
  },
  {
    icon: "♧",
    title: "Group project",
    description: "Rooms designed for collaboration and discussion.",
  },
  {
    icon: "▣",
    title: "Presentation practice",
    description: "Practice your presentation before the big day.",
  },
  {
    icon: "▤",
    title: "Brainstorming",
    description: "Flexible rooms for ideas and teamwork.",
  },
  {
    icon: "✣",
    title: "Exam revision",
    description: "Calm rooms for focused exam preparation.",
  },
];

const features = [
  {
    icon: "⌕",
    title: "Find a Room",
    description: "Search, filter, get recommendations and explore the library map.",
    href: "/search",
  },
  {
    icon: "▣",
    title: "Reservations",
    description: "Reserve a room, pick a time and confirm.",
    href: "/reservation",
  },
  {
    icon: "≡",
    title: "My Activities",
    description: "Reservations, history, favorites and notifications.",
    href: "/activity",
  },
  {
    icon: "ⓘ",
    title: "Information & Help",
    description: "Usage rules, opening hours and frequently asked questions.",
    href: "/help",
  },
  {
    icon: "♙",
    title: "Profile",
    description: "Manage your account and booking preferences.",
    href: "/profile",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#f5f0e6] text-[#343a35]">
      <Header />

      {/* Breadcrumb */}
      <div className="border-b border-[#e5dfd3] bg-[#eee8dc]">
        <div className="mx-auto max-w-6xl px-6 py-2.5 text-xs text-[#7c776e]">
          ⌂ &nbsp; Home
        </div>
      </div>

      <main className="mx-auto max-w-6xl px-6 py-10">

        {/* Hero */}
        <section className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">

          <div className="pt-4">
            <div className="inline-flex rounded-full bg-[#e8dfce] px-3 py-1.5 text-xs font-medium text-[#4d554d]">
              ◷ &nbsp; OPEN TODAY 9 AM – 9 PM
            </div>

            <h1 className="mt-5 max-w-2xl text-4xl font-semibold leading-tight tracking-tight text-[#26352d] sm:text-5xl">
              A place to think,
              <br />
              reserved in{" "}
              <span className="italic text-[#2f654f]">
                a minute.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-7 text-[#687067]">
              Find the right study room for how you work, see when it is free,
              and reserve it in four steps.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/search"
                className="rounded-full bg-[#2e654f] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#24533f]"
              >
                ⌕ &nbsp;Find a room
              </Link>

              <Link
                href="/reservation"
                className="rounded-full border border-[#d8d0c3] bg-[#fffdf8] px-5 py-2.5 text-sm font-medium text-[#555c55] transition hover:bg-[#eee8dc]"
              >
                ▣ &nbsp;Reserve a room
              </Link>
            </div>
          </div>

          {/* Right side */}
          <div className="space-y-3">

            {/* Next reservation */}
            <div className="rounded-2xl bg-[#2e654f] p-5 text-white">
              <p className="text-xs font-medium uppercase tracking-wider text-[#c9dbd1]">
                Your next reservation
              </p>

              <div className="mt-3 flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-semibold">
                    Room B1 · Studio
                  </h2>

                  <p className="mt-1 text-xs text-[#d4e2db]">
                    Saturday, November 21 · 2:00 PM – 4:00 PM
                  </p>
                </div>

                <span className="text-lg">→</span>
              </div>
            </div>

            {/* Open right now */}
            <div className="rounded-2xl border border-[#e2dbce] bg-[#fffdf8] p-5">

              <p className="text-xs font-medium uppercase tracking-wider text-[#817b70]">
                Open right now
              </p>

              <div className="mt-4 space-y-4">

                {[
                  ["Room A1 · Reading Nook", "1 person · Floor 1", "6 slots"],
                  ["Room A2 · Quiet Pair", "2–3 people · Floor 1", "8 slots"],
                  ["Room B1 · Studio", "4–6 people · Floor 2", "7 slots"],
                ].map(([name, info, slots]) => (
                  <div
                    key={name}
                    className="flex items-center justify-between"
                  >
                    <div>
                      <p className="text-sm font-medium text-[#344039]">
                        {name}
                      </p>

                      <p className="mt-0.5 text-xs text-[#8a8378]">
                        {info}
                      </p>
                    </div>

                    <span className="text-xs text-[#397154]">
                      ✓ {slots}
                    </span>
                  </div>
                ))}

              </div>
            </div>

          </div>
        </section>

        {/* Activities */}
        <section className="mt-14">
          <h2 className="text-xl font-semibold text-[#29372f]">
            What are you here to do?
          </h2>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">

            {activities.map((activity) => (
              <Link
                href={`/search?activity=${encodeURIComponent(
                  activity.title
                )}`}
                key={activity.title}
                className="rounded-xl border border-[#e1dbcf] bg-[#fffdf8] p-4 transition hover:-translate-y-1 hover:shadow-sm"
              >
                <span className="text-lg text-[#2e654f]">
                  {activity.icon}
                </span>

                <h3 className="mt-5 text-sm font-semibold text-[#364139]">
                  {activity.title}
                </h3>

                <p className="mt-2 text-xs leading-5 text-[#817b70]">
                  {activity.description}
                </p>
              </Link>
            ))}

          </div>
        </section>

        {/* Everything */}
        <section className="mt-14">
          <h2 className="text-xl font-semibold text-[#29372f]">
            Everything in LOKA
          </h2>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">

            {features.map((feature) => (
              <Link
                href={feature.href}
                key={feature.title}
                className="rounded-xl bg-[#eae1d0] p-5 transition hover:-translate-y-1 hover:bg-[#e5dac6]"
              >
                <span className="text-lg text-[#40574b]">
                  {feature.icon}
                </span>

                <h3 className="mt-4 text-sm font-semibold text-[#354039]">
                  {feature.title}
                </h3>

                <p className="mt-2 text-xs leading-5 text-[#6d756d]">
                  {feature.description}
                </p>
              </Link>
            ))}

          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}