import { mysqlTable, serial, varchar, text, int, mysqlEnum, timestamp } from "drizzle-orm/mysql-core";

export const users = mysqlTable("users", {
  id: serial("id").primaryKey(),
  username: varchar("username", { length: 50 }).notNull(),
  password: varchar("password", { length: 255 }).notNull(),
  role: mysqlEnum("role", ["admin", "user"]).default("user"),
});

export const posts = mysqlTable("posts", {
  id: serial("id").primaryKey(),
  userId: int("user_id").notNull(),
  commitLink: text("commit_link").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});
