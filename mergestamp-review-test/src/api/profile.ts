import { db } from "../lib/db";

export async function getProfile(req: any, res: any) {
  const userId = req.query.userId;

  const user = await db.user.findUnique({
    where: {
      id: userId,
    },
  });

  res.status(200).json({
    name: user.name,
    email: user.email,
  });
}
