import { Router } from "express";
import { db, teamsTable, usersTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { requireAuth, requireAdmin, AuthRequest } from "../middlewares/requireAuth";
import { UploadTeamsBody, AssignTeamsBody } from "@workspace/api-zod";

const router = Router();

router.get("/", requireAuth, async (req: AuthRequest, res) => {
  const { judgeId } = req.query;

  let rows;
  if (judgeId) {
    rows = await db.select().from(teamsTable).where(eq(teamsTable.assignedJudgeId, Number(judgeId)));
  } else if (req.userRole === "judge") {
    rows = await db.select().from(teamsTable).where(eq(teamsTable.assignedJudgeId, req.userId!));
  } else {
    rows = await db.select().from(teamsTable);
  }

  res.json(rows.map(t => ({
    id: t.id,
    teamId: t.teamId,
    teamName: t.teamName,
    theme: t.theme,
    assignedJudgeId: t.assignedJudgeId,
  })));
});

router.post("/upload", requireAuth, requireAdmin, async (req: AuthRequest, res) => {
  const parsed = UploadTeamsBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid request" });
    return;
  }

  for (const team of parsed.data.teams) {
    await db
      .insert(teamsTable)
      .values({ teamId: team.teamId, teamName: team.teamName, theme: team.theme })
      .onConflictDoUpdate({
        target: teamsTable.teamId,
        set: { teamName: team.teamName, theme: team.theme },
      });
  }

  res.json({ message: `${parsed.data.teams.length} teams uploaded successfully` });
});

router.post("/assign", requireAuth, requireAdmin, async (req: AuthRequest, res) => {
  const parsed = AssignTeamsBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid request" });
    return;
  }

  const { theme, judgeId } = parsed.data;

  const [judge] = await db.select().from(usersTable).where(eq(usersTable.id, judgeId)).limit(1);
  if (!judge) {
    res.status(404).json({ error: "Judge not found" });
    return;
  }

  const result = await db
    .update(teamsTable)
    .set({ assignedJudgeId: judgeId })
    .where(eq(teamsTable.theme, theme));

  res.json({ message: `Teams in theme "${theme}" assigned to ${judge.name}` });
});

export default router;
