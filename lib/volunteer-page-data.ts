import { getAdminDb } from "@/lib/firebase-admin";
import { DEFAULT_VOLUNTEER_POSITIONS } from "@/lib/volunteer-positions";
import type { VolunteerPosition } from "@/lib/types/volunteer";

export type VolunteerTestimonial = {
  quote: string;
  name: string;
  role: string;
  image: string;
};

export type VolunteerPositionWithId = VolunteerPosition & { id: string };

function defaultPositionsWithIds(): VolunteerPositionWithId[] {
  return DEFAULT_VOLUNTEER_POSITIONS.map((p, i) => ({
    id: `default-${i}`,
    ...p,
    order: p.order ?? i,
  }));
}

export async function getPublishedVolunteerPositions(): Promise<
  VolunteerPositionWithId[]
> {
  const db = getAdminDb();
  if (!db) {
    return defaultPositionsWithIds();
  }

  try {
    const snapshot = await db
      .collection("volunteerPositions")
      .orderBy("order", "asc")
      .get();

    const allPositions: VolunteerPositionWithId[] = snapshot.docs.map(
      (doc) => ({
        id: doc.id,
        ...(doc.data() as Omit<VolunteerPosition, "id">),
      })
    );

    const published = allPositions.filter((p) => p.published !== false);
    return published.length > 0 ? published : defaultPositionsWithIds();
  } catch {
    return defaultPositionsWithIds();
  }
}

export async function getVolunteerTestimonials(): Promise<
  VolunteerTestimonial[]
> {
  const db = getAdminDb();
  if (!db) {
    return [];
  }

  try {
    const snapshot = await db
      .collection("volunteerTestimonials")
      .orderBy("order", "asc")
      .get();

    return snapshot.docs.map((doc) => doc.data() as VolunteerTestimonial);
  } catch {
    return [];
  }
}