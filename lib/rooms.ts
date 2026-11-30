export type Room = {
  id: string;
  name: string;
  type: string;
  floor: string;
  capacity: number;
  image: string;
  atmosphere: string;
  features: string[];
  availability: Record<string, string[]>;
};

export const timeSlots = [
  "09:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "01:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
  "05:00 PM",
  "06:00 PM",
  "07:00 PM",
  "08:00 PM",
];

export const dates = [
  { day: "Fri", date: "20", month: "Nov" },
  { day: "Sat", date: "21", month: "Nov" },
  { day: "Sun", date: "22", month: "Nov" },
  { day: "Mon", date: "23", month: "Nov" },
  { day: "Tue", date: "24", month: "Nov" },
];

export const rooms: Record<string, Room> = {
  a2: {
    id: "a2",
    name: "Room A2 - Quiet Pair",
    type: "Small room",
    floor: "Floor 1",
    capacity: 3,
    image: "/rooms/a2-1.jpg",
    atmosphere: "Quiet",
    features: [
      "Wi-Fi",
      "Power outlet",
      "Air conditioning",
      "Accessible",
    ],

    availability: {
      "20": [
        "09:00 AM",
        "10:00 AM",
        "11:00 AM",
        "01:00 PM",
        "02:00 PM",
        "03:00 PM",
        "04:00 PM",
        "06:00 PM",
        "08:00 PM",
      ],

      "21": [
        "09:00 AM",
        "10:00 AM",
        "12:00 PM",
        "01:00 PM",
        "02:00 PM",
        "04:00 PM",
        "05:00 PM",
        "07:00 PM",
      ],

      "22": [
        "10:00 AM",
        "11:00 AM",
        "12:00 PM",
        "02:00 PM",
        "03:00 PM",
        "04:00 PM",
        "06:00 PM",
        "07:00 PM",
        "08:00 PM",
      ],

      "23": [
        "09:00 AM",
        "11:00 AM",
        "12:00 PM",
        "01:00 PM",
        "03:00 PM",
        "04:00 PM",
        "05:00 PM",
        "06:00 PM",
      ],

      "24": [
        "09:00 AM",
        "10:00 AM",
        "11:00 AM",
        "01:00 PM",
        "02:00 PM",
        "04:00 PM",
        "06:00 PM",
        "07:00 PM",
        "08:00 PM",
      ],
    },
  },

  b2: {
    id: "b2",
    name: "Room B2 - Garden View",
    type: "Small room",
    floor: "Floor 1",
    capacity: 4,
    image: "/rooms/b2-1.jpg",
    atmosphere: "Relaxed",
    features: [
      "Wi-Fi",
      "Power outlet",
      "Natural light",
      "Garden view",
    ],

    availability: {
      "20": [
        "09:00 AM",
        "11:00 AM",
        "12:00 PM",
        "01:00 PM",
        "03:00 PM",
        "04:00 PM",
        "05:00 PM",
        "07:00 PM",
      ],

      "21": [
        "09:00 AM",
        "10:00 AM",
        "11:00 AM",
        "01:00 PM",
        "02:00 PM",
        "03:00 PM",
        "06:00 PM",
        "08:00 PM",
      ],

      "22": [
        "09:00 AM",
        "10:00 AM",
        "12:00 PM",
        "01:00 PM",
        "04:00 PM",
        "05:00 PM",
        "06:00 PM",
        "07:00 PM",
      ],

      "23": [
        "10:00 AM",
        "11:00 AM",
        "12:00 PM",
        "02:00 PM",
        "03:00 PM",
        "05:00 PM",
        "07:00 PM",
        "08:00 PM",
      ],

      "24": [
        "09:00 AM",
        "11:00 AM",
        "12:00 PM",
        "01:00 PM",
        "02:00 PM",
        "04:00 PM",
        "05:00 PM",
        "06:00 PM",
      ],
    },
  },

  c1: {
    id: "c1",
    name: "Room C1 - Presentation Lab",
    type: "Large room",
    floor: "Floor 2",
    capacity: 8,
    image: "/rooms/c1-1.jpg",
    atmosphere: "Collaborative",
    features: [
      "Wi-Fi",
      "Projector",
      "Power outlet",
      "Whiteboard",
    ],

    availability: {
      "20": [
        "09:00 AM",
        "10:00 AM",
        "01:00 PM",
        "02:00 PM",
        "03:00 PM",
        "05:00 PM",
        "06:00 PM",
        "07:00 PM",
      ],

      "21": [
        "10:00 AM",
        "11:00 AM",
        "12:00 PM",
        "02:00 PM",
        "03:00 PM",
        "04:00 PM",
        "06:00 PM",
        "07:00 PM",
        "08:00 PM",
      ],

      "22": [
        "09:00 AM",
        "10:00 AM",
        "11:00 AM",
        "12:00 PM",
        "01:00 PM",
        "03:00 PM",
        "04:00 PM",
        "06:00 PM",
      ],

      "23": [
        "09:00 AM",
        "10:00 AM",
        "12:00 PM",
        "01:00 PM",
        "02:00 PM",
        "04:00 PM",
        "05:00 PM",
        "07:00 PM",
      ],

      "24": [
        "10:00 AM",
        "11:00 AM",
        "01:00 PM",
        "02:00 PM",
        "03:00 PM",
        "05:00 PM",
        "06:00 PM",
        "08:00 PM",
      ],
    },
  },
};