export interface Reservation {
  id: string;
  roomId: string;
  roomName: string;
  weekday: string;
  day: string;
  month: string;
  timeRange: string;
  people: number;
}

const storageKey = "loka:reservations";

function isReservation(value: unknown): value is Reservation {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const record = value as Record<string, unknown>;

  return (
    typeof record.id === "string" &&
    typeof record.roomId === "string" &&
    typeof record.roomName === "string" &&
    typeof record.weekday === "string" &&
    typeof record.day === "string" &&
    typeof record.month === "string" &&
    typeof record.timeRange === "string" &&
    typeof record.people === "number"
  );
}

export function getReservations(): Reservation[] {
  const storedReservations = window.localStorage.getItem(storageKey);

  if (storedReservations === null) {
    return [];
  }

  const parsed: unknown = JSON.parse(storedReservations);

  if (!Array.isArray(parsed) || !parsed.every(isReservation)) {
    throw new Error("Saved reservation data is invalid.");
  }

  return parsed;
}

export function addReservation(reservation: Reservation): void {
  const reservations = getReservations();
  window.localStorage.setItem(
    storageKey,
    JSON.stringify([reservation, ...reservations])
  );
}
