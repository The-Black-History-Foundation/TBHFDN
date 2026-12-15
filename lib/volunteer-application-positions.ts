/** Fixed choices on the volunteer application form (not Firestore-managed positions). */
export const VOLUNTEER_FORM_STATIC_POSITIONS = [
  {
    id: "unpaid-intern",
    title: "Unpaid Intern",
  },
] as const;

export type VolunteerFormStaticPositionId =
  (typeof VOLUNTEER_FORM_STATIC_POSITIONS)[number]["id"];

const staticById = new Map(
  VOLUNTEER_FORM_STATIC_POSITIONS.map((p) => [p.id, p.title] as const)
);

/** Resolve stored position fields from form/API input (General interest = empty id). */
export function normalizeVolunteerApplicationPosition(
  positionId: string,
  positionTitle: string
): { positionId: string | null; positionTitle: string | null } {
  if (!positionId) {
    return { positionId: null, positionTitle: null };
  }
  const staticTitle = staticById.get(positionId as VolunteerFormStaticPositionId);
  if (staticTitle) {
    return { positionId, positionTitle: staticTitle };
  }
  return {
    positionId,
    positionTitle: positionTitle || null,
  };
}
