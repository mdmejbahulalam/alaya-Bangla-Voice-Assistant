import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const conversations = pgTable("conversations", {
  id: serial().primaryKey(),
  sessionId: text("session_id").notNull(),
  role: text().notNull(),
  content: text().notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});
