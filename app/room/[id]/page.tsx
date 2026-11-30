import { Suspense } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RoomDetailClient from "@/components/RoomDetailClient";

export const instant = false;

const rooms = {
  a2: {
    id: "a2",
    name: "Room A2 · Quiet Pair",
    type: "Small room",
    floor: "Floor 1",

    description:
      "Bright, calm room for tutoring or reviewing notes with a partner.",

    images: [
      "/rooms/a2-1.jpg",
      "/rooms/a2-2.jpg",
      "/rooms/a2-3.jpg",
    ],

    roomType: "Small room",
    atmosphere: "Quiet",
    capacity: "2–3 people",

    amenities: [
      {
        name: "Fast Wi-Fi",
        available: true,
      },
      {
        name: "Power outlets",
        available: true,
      },
      {
        name: "Display screen",
        available: false,
      },
      {
        name: "Whiteboard",
        available: false,
      },
      {
        name: "Natural light",
        available: true,
      },
      {
        name: "Step-free access",
        available: true,
      },
    ],
  },

  b1: {
    id: "b1",
    name: "Room B1 · Studio",
    type: "Studio room",
    floor: "Floor 2",

    description:
      "Flexible studio room for group work, discussion, and collaborative activities.",

    images: [
      "/rooms/b1-1.jpg",
      "/rooms/b1-2.jpg",
      "/rooms/b1-3.jpg",
    ],

    roomType: "Studio room",
    atmosphere: "Collaborative",
    capacity: "4–6 people",

    amenities: [
      {
        name: "Fast Wi-Fi",
        available: true,
      },
      {
        name: "Power outlets",
        available: true,
      },
      {
        name: "Display screen",
        available: true,
      },
      {
        name: "Whiteboard",
        available: true,
      },
      {
        name: "Natural light",
        available: true,
      },
      {
        name: "Step-free access",
        available: true,
      },
    ],
  },

  c1: {
    id: "c1",
    name: "Room C1 · Presentation Lab",
    type: "Group room",
    floor: "Floor 2",

    description:
      "Spacious room for presentation practice, group projects, and collaborative work.",

    images: [
      "/rooms/c1-1.jpg",
      "/rooms/c1-2.jpg",
      "/rooms/c1-3.jpg",
    ],

    roomType: "Group room",
    atmosphere: "Collaborative",
    capacity: "6–10 people",

    amenities: [
      {
        name: "Fast Wi-Fi",
        available: true,
      },
      {
        name: "Power outlets",
        available: true,
      },
      {
        name: "Display screen",
        available: true,
      },
      {
        name: "Whiteboard",
        available: true,
      },
      {
        name: "Natural light",
        available: true,
      },
      {
        name: "Step-free access",
        available: true,
      },
    ],
  },
};

export async function generateStaticParams() {
  return [
    { id: "a2" },
    { id: "b1" },
    { id: "c1" },
  ];
}

export default async function RoomDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const room = rooms[id as keyof typeof rooms];

  if (!room) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f5f0e6]">
        <div className="text-center">
          <h1 className="font-serif text-3xl text-[#26352d]">
            Room not found
          </h1>

          <p className="mt-2 text-sm text-[#777]">
            The room you are looking for does not exist.
          </p>
        </div>
      </main>
    );
  }

  return (
    <>
      <Suspense fallback={null}>
        <Header />
      </Suspense>

      <RoomDetailClient room={room} />

      <Footer />
    </>
  );
}