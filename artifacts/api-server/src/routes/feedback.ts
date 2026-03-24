import { Router, type IRouter } from "express";
import { db, feedbackTable } from "@workspace/db";
import { SubmitFeedbackBody, ListFeedbackResponse } from "@workspace/api-zod";
import { desc } from "drizzle-orm";

const router: IRouter = Router();

async function translateToEnglish(text: string, sourceLang: string): Promise<string> {
  if (sourceLang === "en") return text;
  try {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${sourceLang}|en`;
    const res = await fetch(url, { signal: AbortSignal.timeout(6000) });
    if (!res.ok) return text;
    const json = (await res.json()) as { responseStatus: number; responseData?: { translatedText?: string } };
    if (json.responseStatus === 200 && json.responseData?.translatedText) {
      return json.responseData.translatedText;
    }
    return text;
  } catch {
    return text;
  }
}

router.post("/feedback", async (req, res): Promise<void> => {
  const parsed = SubmitFeedbackBody.safeParse(req.body);
  if (!parsed.success) {
    req.log.warn({ errors: parsed.error.message }, "Invalid feedback body");
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { name, email, feedback, starRating, employeeBehavior, language, originalLanguageCode } = parsed.data;

  const feedbackEnglish = await translateToEnglish(feedback, originalLanguageCode);

  const [entry] = await db
    .insert(feedbackTable)
    .values({
      name,
      email: email ?? null,
      feedback,
      feedbackEnglish,
      starRating,
      employeeBehavior,
      language,
      originalLanguageCode,
    })
    .returning();

  req.log.info({ id: entry.id, language, originalLanguageCode }, "Feedback submitted");

  res.status(201).json({
    id: entry.id,
    message: "Your response has been recorded. Thank you!",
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
    name: row.name,
    email: row.email ?? null,
    feedback: row.feedback,
    feedbackEnglish: row.feedbackEnglish ?? null,
    starRating: row.starRating,
    employeeBehavior: row.employeeBehavior,
    language: row.language,
    originalLanguageCode: row.originalLanguageCode,
    createdAt: row.createdAt.toISOString(),
  }));

  res.json(ListFeedbackResponse.parse({ feedbacks }));
});

export default router;
