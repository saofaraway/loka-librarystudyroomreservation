export const rooms = [
  {
    slug: "room-a2",
    name: "Room A2 - Quiet Pair",
    type: "Small room",
    capacity: "2–3 people",
    atmosphere: "Quiet",
    floor: "Floor 1",
    available: true,
    description: "Bright, calm room for tutoring or reviewing notes with a partner.",
  },
  {
    slug: "room-b2",
    name: "Room B2 - Garden View",
    type: "Group room",
    capacity: "3–5 people",
    atmosphere: "Collaborative",
    floor: "Floor 2",
    available: true,
    description: "A light-filled space with a garden view, ideal for group projects.",
  },
  {
    slug: "room-c1",
    name: "Room C1 - Presentation Lab",
    type: "Presentation room",
    capacity: "6–10 people",
    atmosphere: "Collaborative",
    floor: "Floor 1",
    available: false,
    description: "A flexible room for presentation practice and team workshops.",
  },
  {
    slug: "room-b1",
    name: "Room B1 - Studio",
    type: "Studio room",
    capacity: "4–6 people",
    atmosphere: "Quiet",
    floor: "Floor 2",
    available: true,
    description: "A tucked-away studio with a large table and plenty of room to focus.",
  },
] as const;

export type Room = (typeof rooms)[number];
