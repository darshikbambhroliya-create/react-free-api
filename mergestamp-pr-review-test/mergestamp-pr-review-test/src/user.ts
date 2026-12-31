export type User = {
  id: string;
  name: string;
  isActive: boolean;
};

// Related context: auth.ts calls this function.
export async function getUser(userId: string): Promise<User | null> {
  // Replace this mock with your application's real database lookup if needed.
  const users: User[] = [
    { id: "user-1", name: "Asha", isActive: true },
  ];

  return users.find((user) => user.id === userId) ?? null;
}
