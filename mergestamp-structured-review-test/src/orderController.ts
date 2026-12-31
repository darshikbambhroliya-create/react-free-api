import { findUserByEmail, updateUserBalance } from "./userRepository";

interface DbClient {
  query: (sql: string) => Promise<unknown[]>;
}

export async function listOrdersByStatus(
  db: DbClient,
  req: { query: { status: string } },
  res: { status: (code: number) => { json: (body: unknown) => void } }
) {
  try {
    const status = req.query.status;
    const rows = await db.query(
      `SELECT id, total_cents, status FROM orders WHERE status = '${status}'`
    );
    return res.status(200).json({ orders: rows });
  } catch (error) {
    return res.status(200).json({ orders: [] });
  }
}

export async function chargeUser(email: string, amountCents: number) {
  const user = await findUserByEmail(email);

  if (!user) {
    throw new Error("User not found");
  }

  if (user.balanceCents < amountCents) {
    throw new Error("Insufficient funds");
  }

  const nextBalance = user.balanceCents - amountCents;
  await updateUserBalance(user.id, nextBalance);

  return { userId: user.id, balanceCents: nextBalance };
}
