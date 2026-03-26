import { Router } from "express";
import { db, evaluationsTable, teamsTable } from "@workspace/db";
import { eq, and } from "drizzle-orm";
import { requireAuth, AuthRequest } from "../middlewares/requireAuth";
import { SubmitEvaluationBody } from "@workspace/api-zod";

const router = Router();

router.get("/", requireAuth, async (req: AuthRequest, res) => {
  const rows = await db.select().from(evaluationsTable).where(eq(evaluationsTable.judgeId, req.userId!));
  res.json(rows.map(e => ({
    id: e.id,
    teamId: e.teamId,
    judgeId: e.judgeId,
    r1: e.r1,
    r2: e.r2,
    r3: e.r3,
    r4: e.r4,
    r5: e.r5,
    r6: e.r6,
    total: e.total,
    remarks: e.remarks,
    submittedAt: e.submittedAt.toISOString(),
  })));
});

router.post("/", requireAuth, async (req: AuthRequest, res) => {
  const parsed = SubmitEvaluationBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid evaluation data" });
    return;
  }

  const { teamId, r1, r2, r3, r4, r5, r6, remarks } = parsed.data;
  const total = r1 + r2 + r3 + r4 + r5 + r6;

  const [existing] = await db
    .select()
    .from(evaluationsTable)
    .where(and(eq(evaluationsTable.judgeId, req.userId!), eq(evaluationsTable.teamId, teamId)))
    .limit(1);

  let row;
  if (existing) {
    const [updated] = await db
      .update(evaluationsTable)
      .set({ r1, r2, r3, r4, r5, r6, total, remarks, submittedAt: new Date() })
      .where(eq(evaluationsTable.id, existing.id))
      .returning();
    row = updated;
  } else {
    const [inserted] = await db
      .insert(evaluationsTable)
      .values({ teamId, judgeId: req.userId!, r1, r2, r3, r4, r5, r6, total, remarks })
      .returning();
    row = inserted;
  }

  res.json({
    id: row.id,
    teamId: row.teamId,
    judgeId: row.judgeId,
    r1: row.r1,
    r2: row.r2,
    r3: row.r3,
    r4: row.r4,
    r5: row.r5,
    r6: row.r6,
    total: row.total,
    remarks: row.remarks,
    submittedAt: row.submittedAt.toISOString(),
  });
});

export default router;
