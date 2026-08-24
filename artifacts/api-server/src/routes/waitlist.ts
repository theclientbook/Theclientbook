import { Router, type IRouter } from "express";
import { JoinWaitlistBody } from "@workspace/api-zod";
import { db, waitlistTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router: IRouter = Router();

router.post("/waitlist", async (req, res) => {
  const parsed = JoinWaitlistBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ success: false, message: "Invalid request", alreadyJoined: false });
    return;
  }

  const { email, source } = parsed.data;

  try {
    const existing = await db
      .select()
      .from(waitlistTable)
      .where(eq(waitlistTable.email, email))
      .limit(1);

    if (existing.length > 0) {
      res.status(409).json({ success: true, message: "You're already on the list!", alreadyJoined: true });
      return;
    }

    await db.insert(waitlistTable).values({ email, source });
    res.status(201).json({ success: true, message: "You're on the list!", alreadyJoined: false });
  } catch (err) {
    res.status(500).json({ success: false, message: "Something went wrong. Please try again.", alreadyJoined: false });
  }
});

export default router;
