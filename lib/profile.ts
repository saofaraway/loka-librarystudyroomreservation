export interface ProfileData {
  name: string;
  email: string;
  studentId: string;
  department: string;
  atmosphere: string;
  groupSize: number;
  notifications: {
    reminder: boolean;
    openings: boolean;
    email: boolean;
  };
}

export const defaultProfile: ProfileData = {
  name: "Mina Park",
  email: "mina.park@university.edu",
  studentId: "2024-118302",
  department: "Architecture",
  atmosphere: "Quiet",
  groupSize: 2,
  notifications: {
    reminder: true,
    openings: true,
    email: false,
  },
};

const storageKey = "loka:profile";
const profileChangeEvent = "loka:profile-change";

export function subscribeToProfile(onChange: () => void) {
  const handleStorage = (event: StorageEvent) => {
    if (event.key === storageKey) {
      onChange();
    }
  };

  window.addEventListener("storage", handleStorage);
  window.addEventListener(profileChangeEvent, onChange);

  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(profileChangeEvent, onChange);
  };
}

export function getProfileSnapshot(): string | null {
  return window.localStorage.getItem(storageKey);
}

export function getServerProfileSnapshot(): null {
  return null;
}

function isProfileData(value: unknown): value is ProfileData {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const record = value as Record<string, unknown>;
  const notifications = record.notifications;

  if (typeof notifications !== "object" || notifications === null) {
    return false;
  }

  const notificationRecord = notifications as Record<string, unknown>;

  return (
    typeof record.name === "string" &&
    typeof record.email === "string" &&
    typeof record.studentId === "string" &&
    typeof record.department === "string" &&
    typeof record.atmosphere === "string" &&
    typeof record.groupSize === "number" &&
    typeof notificationRecord.reminder === "boolean" &&
    typeof notificationRecord.openings === "boolean" &&
    typeof notificationRecord.email === "boolean"
  );
}

export function parseProfile(storedProfile: string): ProfileData {
  const parsed: unknown = JSON.parse(storedProfile);

  if (!isProfileData(parsed)) {
    throw new Error("Saved profile data is invalid.");
  }

  return parsed;
}

export function saveProfile(profile: ProfileData): void {
  window.localStorage.setItem(storageKey, JSON.stringify(profile));
  window.dispatchEvent(new Event(profileChangeEvent));
}
