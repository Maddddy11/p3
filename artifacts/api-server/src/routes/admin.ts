import { Router } from "express";
import { db, usersTable, teamsTable, evaluationsTable } from "@workspace/db";
import { eq, sql } from "drizzle-orm";
import { requireAuth, requireAdmin, AuthRequest } from "../middlewares/requireAuth";

const router = Router();

router.get("/leaderboard", requireAuth, requireAdmin, async (_req, res) => {
  const rows = await db
    .select({
      teamId: teamsTable.teamId,
      teamName: teamsTable.teamName,
      theme: teamsTable.theme,
      averageScore: sql<number>`AVG(${evaluationsTable.total})`,
      evaluationCount: sql<number>`COUNT(${evaluationsTable.id})`,
    })
    .from(teamsTable)
    .leftJoin(evaluationsTable, eq(evaluationsTable.teamId, teamsTable.id))
    .groupBy(teamsTable.id, teamsTable.teamId, teamsTable.teamName, teamsTable.theme)
    .orderBy(sql`AVG(${evaluationsTable.total}) DESC NULLS LAST`);

  res.json(rows.map(r => ({
    teamId: r.teamId,
    teamName: r.teamName,
    theme: r.theme,
    averageScore: r.averageScore ? Number(Number(r.averageScore).toFixed(2)) : 0,
    evaluationCount: Number(r.evaluationCount),
  })));
});

router.get("/judges", requireAuth, requireAdmin, async (_req, res) => {
  const rows = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.role, "judge"));

  res.json(rows.map(u => ({
    id: u.id,
    username: u.username,
    name: u.name,
    track: u.track,
    isFirstLogin: u.isFirstLogin,
  })));
});

export default router;
