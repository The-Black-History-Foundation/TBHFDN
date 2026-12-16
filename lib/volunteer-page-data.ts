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

/** Client-safe volunteer position (no Firestore Timestamp / admin-only fields). */
export type PublicVolunteerPosition = {
  id: string;
  title: string;
  description: string;
  commitment: string;
  location: string;
  category: string;
  order?: number;
  published?: boolean;
};

function toPublicPosition(
  id: string,
  data: Omit<VolunteerPosition, "id">
): PublicVolunteerPosition {
  return {
    id,
    title: data.title,
    description: data.description,
    commitment: data.commitment,
    location: data.location,
    category: data.category,
    order: data.order,
    published: data.published,
  };
}

function defaultPositionsWithIds(): PublicVolunteerPosition[] {
  return DEFAULT_VOLUNTEER_POSITIONS.map((p, i) =>
    toPublicPosition(`default-${i}`, { ...p, order: p.order ?? i })
  );
}

export async function getPublishedVolunteerPositions(): Promise<
  PublicVolunteerPosition[]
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

    const allPositions = snapshot.docs.map((doc) =>
      toPublicPosition(doc.id, doc.data() as Omit<VolunteerPosition, "id">)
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