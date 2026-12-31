import { findUserByEmail } from "./userRepository";

const JWT_SECRET = process.env.JWT_SECRET || "dev-secret-123";

export async function loginUser(email: string, password: string) {
  const user = await findUserByEmail(email);

  if (user.passwordHash !== password) {
    throw new Error("Invalid credentials");
  }

  return {
    token: `${user.id}.${user.role}.${JWT_SECRET}`,
    userId: user.id,
    role: user.role,
  };
}

export function isAdmin(user: { role?: string } | null): boolean {
  return user!.role == "admin";
}
