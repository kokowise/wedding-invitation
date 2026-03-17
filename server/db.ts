import { eq, desc, and } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import {
  InsertUser,
  users,
  invitations,
  InsertInvitation,
  rsvpResponses,
  InsertRsvpResponse,
  orders,
  InsertOrder,
  qrCodes,
  InsertQrCode,
} from "../drizzle/schema";
import { ENV } from "./_core/env";

let _db: ReturnType<typeof drizzle> | null = null;

export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

// ── Users ──────────────────────────────────────────────────────────────────
export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) throw new Error("User openId is required for upsert");
  const db = await getDb();
  if (!db) return;
  const values: InsertUser = { openId: user.openId };
  const updateSet: Record<string, unknown> = {};
  const textFields = ["name", "email", "loginMethod"] as const;
  for (const f of textFields) {
    const v = user[f];
    if (v !== undefined) { values[f] = v ?? null; updateSet[f] = v ?? null; }
  }
  if (user.lastSignedIn !== undefined) { values.lastSignedIn = user.lastSignedIn; updateSet.lastSignedIn = user.lastSignedIn; }
  if (user.role !== undefined) { values.role = user.role; updateSet.role = user.role; }
  else if (user.openId === ENV.ownerOpenId) { values.role = "admin"; updateSet.role = "admin"; }
  if (!values.lastSignedIn) values.lastSignedIn = new Date();
  if (Object.keys(updateSet).length === 0) updateSet.lastSignedIn = new Date();
  await db.insert(users).values(values).onDuplicateKeyUpdate({ set: updateSet });
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);
  return result[0];
}

// ── Invitations ────────────────────────────────────────────────────────────
export async function createInvitation(data: InsertInvitation) {
  const db = await getDb();
  if (!db) throw new Error("DB unavailable");
  await db.insert(invitations).values(data);
  const result = await db.select().from(invitations).where(eq(invitations.slug, data.slug)).limit(1);
  return result[0];
}

export async function getInvitationBySlug(slug: string) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(invitations).where(eq(invitations.slug, slug)).limit(1);
  return result[0];
}

export async function getInvitationById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(invitations).where(eq(invitations.id, id)).limit(1);
  return result[0];
}

export async function getInvitationsByUser(userId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(invitations).where(eq(invitations.userId, userId)).orderBy(desc(invitations.createdAt));
}

export async function getAllInvitations() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(invitations).orderBy(desc(invitations.createdAt));
}

export async function updateInvitation(id: number, data: Partial<InsertInvitation>) {
  const db = await getDb();
  if (!db) throw new Error("DB unavailable");
  await db.update(invitations).set(data).where(eq(invitations.id, id));
  return getInvitationById(id);
}

export async function deleteInvitation(id: number) {
  const db = await getDb();
  if (!db) throw new Error("DB unavailable");
  await db.delete(invitations).where(eq(invitations.id, id));
}

// ── RSVP ───────────────────────────────────────────────────────────────────
export async function createRsvp(data: InsertRsvpResponse) {
  const db = await getDb();
  if (!db) throw new Error("DB unavailable");
  await db.insert(rsvpResponses).values(data);
  const result = await db.select().from(rsvpResponses)
    .where(and(eq(rsvpResponses.invitationId, data.invitationId), eq(rsvpResponses.guestName, data.guestName)))
    .orderBy(desc(rsvpResponses.createdAt)).limit(1);
  return result[0];
}

export async function getRsvpByInvitation(invitationId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(rsvpResponses).where(eq(rsvpResponses.invitationId, invitationId)).orderBy(desc(rsvpResponses.createdAt));
}

export async function getAllRsvp() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(rsvpResponses).orderBy(desc(rsvpResponses.createdAt));
}

// ── Orders ─────────────────────────────────────────────────────────────────
export async function createOrder(data: InsertOrder) {
  const db = await getDb();
  if (!db) throw new Error("DB unavailable");
  await db.insert(orders).values(data);
  const result = await db.select().from(orders)
    .where(eq(orders.customerPhone, data.customerPhone))
    .orderBy(desc(orders.createdAt)).limit(1);
  return result[0];
}

export async function getAllOrders() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(orders).orderBy(desc(orders.createdAt));
}

export async function getOrderById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(orders).where(eq(orders.id, id)).limit(1);
  return result[0];
}

export async function updateOrderStatus(id: number, status: "pending" | "approved" | "rejected" | "completed", adminNote?: string, price?: number) {
  const db = await getDb();
  if (!db) throw new Error("DB unavailable");
  const updateData: Record<string, unknown> = { status };
  if (adminNote !== undefined) updateData.adminNote = adminNote;
  if (price !== undefined) updateData.price = price;
  await db.update(orders).set(updateData).where(eq(orders.id, id));
  return getOrderById(id);
}

// ── QR Codes ───────────────────────────────────────────────────────────────
export async function createQrCode(data: InsertQrCode) {
  const db = await getDb();
  if (!db) throw new Error("DB unavailable");
  await db.insert(qrCodes).values(data);
  const result = await db.select().from(qrCodes).where(eq(qrCodes.invitationId, data.invitationId)).orderBy(desc(qrCodes.createdAt)).limit(1);
  return result[0];
}

export async function getQrCodesByInvitation(invitationId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(qrCodes).where(eq(qrCodes.invitationId, invitationId)).orderBy(desc(qrCodes.createdAt));
}
