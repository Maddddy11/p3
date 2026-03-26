import { pgTable, serial, integer, real, text, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { teamsTable } from "./teams";
import { usersTable } from "./users";

export const evaluationsTable = pgTable("evaluations", {
  id: serial("id").primaryKey(),
  teamId: integer("team_id").notNull().references(() => teamsTable.id),
  judgeId: integer("judge_id").notNull().references(() => usersTable.id),
  r1: real("r1").notNull(),
  r2: real("r2").notNull(),
  r3: real("r3").notNull(),
  r4: real("r4").notNull(),
  r5: real("r5").notNull(),
  r6: real("r6").notNull(),
  total: real("total").notNull(),
  remarks: text("remarks"),
  submittedAt: timestamp("submitted_at").defaultNow().notNull(),
});

export const insertEvaluationSchema = createInsertSchema(evaluationsTable).omit({ id: true, submittedAt: true });
export type InsertEvaluation = z.infer<typeof insertEvaluationSchema>;
export type Evaluation = typeof evaluationsTable.$inferSelect;
