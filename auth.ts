import { getUser } from "./user";

export async function login(userId: string) {
  const user = await getUser(userId);

  if (!user) {
    throw new Error("User not found");
  }

  return {
    id: user.id,
    name: user.name,
  };
}
