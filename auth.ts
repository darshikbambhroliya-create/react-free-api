import { getUser } from "./user";

export async function login(userId: string) {
  const user = await getUser(userId);

  // PR change: the active-user check is missing.
  return {
    id: user!.id,
    name: user!.name,
  };
}
