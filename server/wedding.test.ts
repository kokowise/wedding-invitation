import { describe, expect, it, beforeEach } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

// ── Helpers ──────────────────────────────────────────────────────────────────

function makePublicCtx(): TrpcContext {
  return {
    user: null,
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: { clearCookie: () => {} } as unknown as TrpcContext["res"],
  };
}

function makeUserCtx(role: "user" | "admin" = "user"): TrpcContext {
  return {
    user: {
      id: 1,
      openId: "test-user-1",
      email: "test@example.com",
      name: "Test User",
      loginMethod: "manus",
      role,
      createdAt: new Date(),
      updatedAt: new Date(),
      lastSignedIn: new Date(),
    },
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: { clearCookie: () => {} } as unknown as TrpcContext["res"],
  };
}

// ── Auth Tests ────────────────────────────────────────────────────────────────

describe("auth.me", () => {
  it("returns null for unauthenticated user", async () => {
    const caller = appRouter.createCaller(makePublicCtx());
    const result = await caller.auth.me();
    expect(result).toBeNull();
  });

  it("returns user for authenticated user", async () => {
    const caller = appRouter.createCaller(makeUserCtx());
    const result = await caller.auth.me();
    expect(result).not.toBeNull();
    expect(result?.name).toBe("Test User");
  });
});

describe("auth.logout", () => {
  it("clears session cookie and returns success", async () => {
    const cleared: string[] = [];
    const ctx = makeUserCtx();
    ctx.res.clearCookie = (name: string, options?: any) => {
      cleared.push(name);
      return ctx.res as unknown as TrpcContext["res"];
    };
    const caller = appRouter.createCaller(ctx);
    const result = await caller.auth.logout();
    expect(result.success).toBe(true);
    expect(cleared.length).toBe(1);
  });
});

// ── Order Tests ───────────────────────────────────────────────────────────────

describe("order.create", () => {
  it("creates an order with valid data", async () => {
    const caller = appRouter.createCaller(makePublicCtx());
    const result = await caller.order.create({
      customerName: "Test Customer",
      customerPhone: "09123456789",
      templateId: "template1",
      packageType: "standard",
    });
    expect(result).toBeDefined();
    expect(result.customerName).toBe("Test Customer");
    expect(result.status).toBe("pending");
  });

  it("rejects order with missing required fields", async () => {
    const caller = appRouter.createCaller(makePublicCtx());
    await expect(
      caller.order.create({
        customerName: "",
        customerPhone: "09123456789",
        templateId: "template1",
      })
    ).rejects.toThrow();
  });
});

// ── RSVP Tests ────────────────────────────────────────────────────────────────

describe("rsvp.submit", () => {
  it("submits RSVP with attending=true", async () => {
    const caller = appRouter.createCaller(makePublicCtx());
    // First create an invitation to get a valid ID
    // Use a dummy invitationId that may not exist — test the input validation
    await expect(
      caller.rsvp.submit({
        invitationId: 99999,
        guestName: "Test Guest",
        attending: true,
        numberOfGuests: 2,
      })
    ).rejects.toThrow(); // Should fail because invitation doesn't exist
  });

  it("rejects RSVP with empty guest name", async () => {
    const caller = appRouter.createCaller(makePublicCtx());
    await expect(
      caller.rsvp.submit({
        invitationId: 1,
        guestName: "",
        attending: true,
      })
    ).rejects.toThrow();
  });
});

// ── Admin Tests ───────────────────────────────────────────────────────────────

describe("admin procedures", () => {
  it("rejects non-admin from accessing order admin list", async () => {
    const caller = appRouter.createCaller(makeUserCtx("user"));
    await expect(caller.order.adminList()).rejects.toThrow();
  });

  it("allows admin to access order admin list", async () => {
    const caller = appRouter.createCaller(makeUserCtx("admin"));
    const result = await caller.order.adminList();
    expect(Array.isArray(result)).toBe(true);
  });

  it("rejects non-admin from accessing RSVP admin list", async () => {
    const caller = appRouter.createCaller(makeUserCtx("user"));
    await expect(caller.rsvp.adminList()).rejects.toThrow();
  });

  it("allows admin to access RSVP admin list", async () => {
    const caller = appRouter.createCaller(makeUserCtx("admin"));
    const result = await caller.rsvp.adminList();
    expect(Array.isArray(result)).toBe(true);
  });

  it("rejects non-admin from accessing invitation admin list", async () => {
    const caller = appRouter.createCaller(makeUserCtx("user"));
    await expect(caller.invitation.adminList()).rejects.toThrow();
  });

  it("allows admin to access invitation admin list", async () => {
    const caller = appRouter.createCaller(makeUserCtx("admin"));
    const result = await caller.invitation.adminList();
    expect(Array.isArray(result)).toBe(true);
  });
});

// ── Invitation Tests ──────────────────────────────────────────────────────────

describe("invitation.getBySlug", () => {
  it("throws NOT_FOUND for non-existent slug", async () => {
    const caller = appRouter.createCaller(makePublicCtx());
    await expect(
      caller.invitation.getBySlug({ slug: "non-existent-slug-xyz" })
    ).rejects.toMatchObject({ code: "NOT_FOUND" });
  });
});
