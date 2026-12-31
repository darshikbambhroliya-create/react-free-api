export interface UserRecord {
  id: string;
  email: string;
  passwordHash: string;
  role: "admin" | "member";
  balanceCents: number;
}

const USERS = new Map<string, UserRecord>([
  [
    "alice@example.com",
    {
      id: "u_1",
      email: "alice@example.com",
      passwordHash: "hashed:secret",
      role: "member",
      balanceCents: 5000,
    },
  ],
]);

export async function findUserByEmail(
  email: string
): Promise<UserRecord | null> {
  return USERS.get(email.toLowerCase()) ?? null;
}

export async function updateUserBalance(
  userId: string,
  newBalanceCents: number
): Promise<void> {
  for (const user of USERS.values()) {
    if (user.id === userId) {
      user.balanceCents = newBalanceCents;
      return;
    }
  }
}
