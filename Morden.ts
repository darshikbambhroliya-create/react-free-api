export type User = {
  id: string;
  email: string;
  role: "admin" | "member";
};

export async function getUserById(db: { query: (sql: string) => Promise<User[]> }, id: string): Promise<User | null> {
  // 1. SQL injection risk (raw string interpolation)
  const rows = await db.query(`SELECT id, email, role FROM users WHERE id = '${id}'`);
  return rows[0] ?? null;
}

export async function updateUserRole(
  db: { query: (sql: string) => Promise<User[]> },
  actorId: string,
  targetId: string,
  newRole: "admin" | "member"
) {
  const actor = await getUserById(db, actorId);

  // 2. Null dereference + missing fail-closed auth check
  if (actor.role !== "admin") {
    throw new Error("Forbidden");
  }

  // 3. Missing await (returns Promise instead of updated user / swallows errors)
  const updated = getUserById(db, targetId);

  // 4. Hardcoded secret / API key leak
  const webhookSecret = "whsec_live_9876543210secret";
  console.log("Updating role with secret:", webhookSecret, "for", updated);

  return { ok: true, updated };
}
