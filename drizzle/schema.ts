import {
  int,
  mysqlEnum,
  mysqlTable,
  text,
  timestamp,
  varchar,
  json,
  boolean,
  decimal,
} from "drizzle-orm/mysql-core";

export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// Wedding Invitations
export const invitations = mysqlTable("invitations", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  slug: varchar("slug", { length: 128 }).notNull().unique(),
  templateId: varchar("templateId", { length: 32 }).notNull().default("template1"),
  groomName: varchar("groomName", { length: 128 }).notNull(),
  brideName: varchar("brideName", { length: 128 }).notNull(),
  groomParents: text("groomParents"),
  brideParents: text("brideParents"),
  groomTitle: text("groomTitle"),
  brideTitle: text("brideTitle"),
  weddingDate: varchar("weddingDate", { length: 32 }).notNull(),
  weddingTime: varchar("weddingTime", { length: 32 }).notNull(),
  venueName: varchar("venueName", { length: 256 }).notNull(),
  venueAddress: text("venueAddress").notNull(),
  venueMapLat: decimal("venueMapLat", { precision: 10, scale: 7 }),
  venueMapLng: decimal("venueMapLng", { precision: 10, scale: 7 }),
  venueMapUrl: text("venueMapUrl"),
  themeColor: varchar("themeColor", { length: 32 }).default("rose"),
  customColor: varchar("customColor", { length: 16 }),
  emoji: varchar("emoji", { length: 64 }).default("❤️"),
  animationStyle: varchar("animationStyle", { length: 32 }).default("hearts"),
  animationSpeed: varchar("animationSpeed", { length: 16 }).default("medium"),
  animationDensity: varchar("animationDensity", { length: 16 }).default("medium"),
  musicUrl: text("musicUrl"),
  musicName: varchar("musicName", { length: 128 }),
  photos: json("photos").$type<string[]>(),
  coverMessage: text("coverMessage"),
  invitationText: text("invitationText"),
  isPublished: boolean("isPublished").default(false),
  isActive: boolean("isActive").default(true),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Invitation = typeof invitations.$inferSelect;
export type InsertInvitation = typeof invitations.$inferInsert;

// RSVP Responses
export const rsvpResponses = mysqlTable("rsvp_responses", {
  id: int("id").autoincrement().primaryKey(),
  invitationId: int("invitationId").notNull(),
  guestName: varchar("guestName", { length: 128 }).notNull(),
  guestPhone: varchar("guestPhone", { length: 32 }),
  attending: boolean("attending").notNull(),
  message: text("message"),
  numberOfGuests: int("numberOfGuests").default(1),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type RsvpResponse = typeof rsvpResponses.$inferSelect;
export type InsertRsvpResponse = typeof rsvpResponses.$inferInsert;

// Orders
export const orders = mysqlTable("orders", {
  id: int("id").autoincrement().primaryKey(),
  invitationId: int("invitationId"),
  customerName: varchar("customerName", { length: 128 }).notNull(),
  customerPhone: varchar("customerPhone", { length: 32 }).notNull(),
  customerViber: varchar("customerViber", { length: 64 }),
  customerTelegram: varchar("customerTelegram", { length: 64 }),
  templateId: varchar("templateId", { length: 32 }).notNull(),
  packageType: varchar("packageType", { length: 32 }).default("standard"),
  status: mysqlEnum("status", ["pending", "approved", "rejected", "completed"]).default("pending").notNull(),
  adminNote: text("adminNote"),
  price: decimal("price", { precision: 10, scale: 2 }),
  currency: varchar("currency", { length: 8 }).default("MMK"),
  groomName: varchar("groomName", { length: 128 }),
  brideName: varchar("brideName", { length: 128 }),
  weddingDate: varchar("weddingDate", { length: 32 }),
  specialRequests: text("specialRequests"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Order = typeof orders.$inferSelect;
export type InsertOrder = typeof orders.$inferInsert;

// QR Codes
export const qrCodes = mysqlTable("qr_codes", {
  id: int("id").autoincrement().primaryKey(),
  invitationId: int("invitationId").notNull(),
  qrUrl: text("qrUrl").notNull(),
  backgroundImageUrl: text("backgroundImageUrl"),
  style: varchar("style", { length: 32 }).default("classic"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type QrCode = typeof qrCodes.$inferSelect;
export type InsertQrCode = typeof qrCodes.$inferInsert;
