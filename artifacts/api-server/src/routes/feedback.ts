import { Router, type IRouter } from "express";
import { db, feedbackTable } from "@workspace/db";
import { SubmitFeedbackBody, ListFeedbackResponse } from "@workspace/api-zod";
import { desc } from "drizzle-orm";

const router: IRouter = Router();

router.post("/feedback", async (req, res): Promise<void> => {
  const parsed = SubmitFeedbackBody.safeParse(req.body);
  if (!parsed.success) {
    req.log.warn({ errors: parsed.error.message }, "Invalid feedback body");
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [entry] = await db
    .insert(feedbackTable)
    .values({
      customerName: parsed.data.customerName ?? null,
      feedback: parsed.data.feedback,
      starRating: parsed.data.starRating,
      employeeBehavior: parsed.data.employeeBehavior,
      language: parsed.data.language,
    })
    .returning();

  res.status(201).json({
    id: entry.id,
    message: "Feedback submitted successfully",
    createdAt: entry.createdAt.toISOString(),
  });
});

router.get("/feedback", async (req, res): Promise<void> => {
  const rows = await db
    .select()
    .from(feedbackTable)
    .orderBy(desc(feedbackTable.createdAt));

  const feedbacks = rows.map((row) => ({
    id: row.id,
    customerName: row.customerName ?? null,
    feedback: row.feedback,
    starRating: row.starRating,
    employeeBehavior: row.employeeBehavior,
    language: row.language,
    createdAt: row.createdAt.toISOString(),
  }));

  res.json(ListFeedbackResponse.parse({ feedbacks }));
});

export default router;
