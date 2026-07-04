import type { Request, Response, NextFunction } from "express";
import { db, adminUsersTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";

declare module "express-session" {
  interface SessionData {
    adminId?: string;
    adminRole?: string;
  }
}

export async function ensureSeedAdmin() {
  const username = process.env["ADMIN_USERNAME"] || "admin";
  const password = process.env["ADMIN_PASSWORD"] || "Admin@Muscab2026!";

  const existing = await db
    .select()
    .from(adminUsersTable)
    .where(eq(adminUsersTable.username, username))
    .limit(1);

  if (existing.length === 0) {
    const passwordHash = await bcrypt.hash(password, 12);
    await db.insert(adminUsersTable).values({
      username,
      passwordHash,
      role: "full_access",
    });
  }
}

export function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  if (!req.session.adminId) {
    res.status(401).json({ error: "Belum login" });
    return;
  }
  next();
}

export function requireRole(...roles: string[]) {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.session.adminId) {
      res.status(401).json({ error: "Belum login" });
      return;
    }
    if (!roles.includes(req.session.adminRole || "")) {
      res.status(403).json({ error: "Tidak punya akses" });
      return;
    }
    next();
  };
}
