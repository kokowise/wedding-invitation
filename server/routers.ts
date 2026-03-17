import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { notifyOwner } from "./_core/notification";
import {
  createInvitation,
  getInvitationBySlug,
  getInvitationById,
  getInvitationsByUser,
  getAllInvitations,
  updateInvitation,
  deleteInvitation,
  createRsvp,
  getRsvpByInvitation,
  getAllRsvp,
  createOrder,
  getAllOrders,
  getOrderById,
  updateOrderStatus,
  createQrCode,
  getQrCodesByInvitation,
} from "./db";
import { nanoid } from "nanoid";

function adminProcedure() {
  return protectedProcedure.use(({ ctx, next }) => {
    if (ctx.user.role !== "admin") throw new TRPCError({ code: "FORBIDDEN", message: "Admin access required" });
    return next({ ctx });
  });
}

const invitationInputSchema = z.object({
  templateId: z.string().default("template1"),
  groomName: z.string().min(1),
  brideName: z.string().min(1),
  groomParents: z.string().optional(),
  brideParents: z.string().optional(),
  groomTitle: z.string().optional(),
  brideTitle: z.string().optional(),
  weddingDate: z.string().min(1),
  weddingTime: z.string().min(1),
  venueName: z.string().min(1),
  venueAddress: z.string().min(1),
  venueMapLat: z.string().optional(),
  venueMapLng: z.string().optional(),
  venueMapUrl: z.string().optional(),
  themeColor: z.string().default("rose"),
  customColor: z.string().optional(),
  emoji: z.string().default("❤️"),
  animationStyle: z.string().default("hearts"),
  animationSpeed: z.string().default("medium"),
  animationDensity: z.string().default("medium"),
  musicUrl: z.string().optional(),
  musicName: z.string().optional(),
  photos: z.array(z.string()).optional(),
  coverMessage: z.string().optional(),
  invitationText: z.string().optional(),
});

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query((opts) => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),

  // ── Invitations ─────────────────────────────────────────────────────────
  invitation: router({
    create: protectedProcedure
      .input(invitationInputSchema)
      .mutation(async ({ ctx, input }) => {
        const slug = `${nanoid(8)}-${input.groomName.toLowerCase().replace(/\s+/g, "")}-${input.brideName.toLowerCase().replace(/\s+/g, "")}`;
        const inv = await createInvitation({
          ...input,
          userId: ctx.user.id,
          slug,
          venueMapLat: input.venueMapLat ? (input.venueMapLat as unknown as any) : undefined,
          venueMapLng: input.venueMapLng ? (input.venueMapLng as unknown as any) : undefined,
          photos: input.photos ?? [],
        });
        return inv;
      }),

    update: protectedProcedure
      .input(z.object({ id: z.number(), data: invitationInputSchema.partial() }))
      .mutation(async ({ ctx, input }) => {
        const inv = await getInvitationById(input.id);
        if (!inv) throw new TRPCError({ code: "NOT_FOUND" });
        if (inv.userId !== ctx.user.id && ctx.user.role !== "admin") throw new TRPCError({ code: "FORBIDDEN" });
        return updateInvitation(input.id, input.data as any);
      }),

    publish: protectedProcedure
      .input(z.object({ id: z.number(), isPublished: z.boolean() }))
      .mutation(async ({ ctx, input }) => {
        const inv = await getInvitationById(input.id);
        if (!inv) throw new TRPCError({ code: "NOT_FOUND" });
        if (inv.userId !== ctx.user.id && ctx.user.role !== "admin") throw new TRPCError({ code: "FORBIDDEN" });
        return updateInvitation(input.id, { isPublished: input.isPublished });
      }),

    delete: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ ctx, input }) => {
        const inv = await getInvitationById(input.id);
        if (!inv) throw new TRPCError({ code: "NOT_FOUND" });
        if (inv.userId !== ctx.user.id && ctx.user.role !== "admin") throw new TRPCError({ code: "FORBIDDEN" });
        await deleteInvitation(input.id);
        return { success: true };
      }),

    myList: protectedProcedure.query(async ({ ctx }) => {
      return getInvitationsByUser(ctx.user.id);
    }),

    getBySlug: publicProcedure
      .input(z.object({ slug: z.string() }))
      .query(async ({ input }) => {
        const inv = await getInvitationBySlug(input.slug);
        if (!inv) throw new TRPCError({ code: "NOT_FOUND" });
        return inv;
      }),

    getById: protectedProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ ctx, input }) => {
        const inv = await getInvitationById(input.id);
        if (!inv) throw new TRPCError({ code: "NOT_FOUND" });
        if (inv.userId !== ctx.user.id && ctx.user.role !== "admin") throw new TRPCError({ code: "FORBIDDEN" });
        return inv;
      }),

    adminList: adminProcedure()
      .query(async () => getAllInvitations()),
  }),

  // ── RSVP ────────────────────────────────────────────────────────────────
  rsvp: router({
    submit: publicProcedure
      .input(z.object({
        invitationId: z.number(),
        guestName: z.string().min(1),
        guestPhone: z.string().optional(),
        attending: z.boolean(),
        message: z.string().optional(),
        numberOfGuests: z.number().min(1).max(20).default(1),
      }))
      .mutation(async ({ input }) => {
        const inv = await getInvitationById(input.invitationId);
        if (!inv) throw new TRPCError({ code: "NOT_FOUND" });
        const rsvp = await createRsvp(input);
        await notifyOwner({
          title: `New RSVP: ${input.guestName}`,
          content: `${input.guestName} ${input.attending ? "will attend" : "cannot attend"} ${inv.groomName} & ${inv.brideName}'s wedding. Guests: ${input.numberOfGuests}. Message: ${input.message || "none"}`,
        }).catch(() => {});
        return rsvp;
      }),

    listByInvitation: protectedProcedure
      .input(z.object({ invitationId: z.number() }))
      .query(async ({ ctx, input }) => {
        const inv = await getInvitationById(input.invitationId);
        if (!inv) throw new TRPCError({ code: "NOT_FOUND" });
        if (inv.userId !== ctx.user.id && ctx.user.role !== "admin") throw new TRPCError({ code: "FORBIDDEN" });
        return getRsvpByInvitation(input.invitationId);
      }),

    adminList: adminProcedure().query(async () => getAllRsvp()),
  }),

  // ── Orders ───────────────────────────────────────────────────────────────
  order: router({
    create: publicProcedure
      .input(z.object({
        customerName: z.string().min(1),
        customerPhone: z.string().min(1),
        customerViber: z.string().optional(),
        customerTelegram: z.string().optional(),
        templateId: z.string().min(1),
        packageType: z.string().default("standard"),
        groomName: z.string().optional(),
        brideName: z.string().optional(),
        weddingDate: z.string().optional(),
        specialRequests: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        const order = await createOrder(input);
        await notifyOwner({
          title: `New Order from ${input.customerName}`,
          content: `Template: ${input.templateId} | Package: ${input.packageType} | Phone: ${input.customerPhone} | Viber: ${input.customerViber || "N/A"} | Telegram: ${input.customerTelegram || "N/A"} | Couple: ${input.groomName || "?"} & ${input.brideName || "?"}`,
        }).catch(() => {});
        return order;
      }),

    adminList: adminProcedure().query(async () => getAllOrders()),

    adminGetById: adminProcedure()
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        const order = await getOrderById(input.id);
        if (!order) throw new TRPCError({ code: "NOT_FOUND" });
        return order;
      }),

    adminUpdateStatus: adminProcedure()
      .input(z.object({
        id: z.number(),
        status: z.enum(["pending", "approved", "rejected", "completed"]),
        adminNote: z.string().optional(),
        price: z.number().optional(),
      }))
      .mutation(async ({ input }) => {
        return updateOrderStatus(input.id, input.status, input.adminNote, input.price);
      }),
  }),

  // ── QR Codes ─────────────────────────────────────────────────────────────
  qr: router({
    create: protectedProcedure
      .input(z.object({
        invitationId: z.number(),
        qrUrl: z.string(),
        backgroundImageUrl: z.string().optional(),
        style: z.string().default("classic"),
      }))
      .mutation(async ({ ctx, input }) => {
        const inv = await getInvitationById(input.invitationId);
        if (!inv) throw new TRPCError({ code: "NOT_FOUND" });
        if (inv.userId !== ctx.user.id && ctx.user.role !== "admin") throw new TRPCError({ code: "FORBIDDEN" });
        return createQrCode(input);
      }),

    listByInvitation: protectedProcedure
      .input(z.object({ invitationId: z.number() }))
      .query(async ({ ctx, input }) => {
        const inv = await getInvitationById(input.invitationId);
        if (!inv) throw new TRPCError({ code: "NOT_FOUND" });
        if (inv.userId !== ctx.user.id && ctx.user.role !== "admin") throw new TRPCError({ code: "FORBIDDEN" });
        return getQrCodesByInvitation(input.invitationId);
      }),
  }),

  // ── File Upload ───────────────────────────────────────────────────────────
  upload: router({
    getUploadUrl: protectedProcedure
      .input(z.object({ filename: z.string(), contentType: z.string() }))
      .mutation(async ({ input }) => {
        const { storagePut } = await import("./storage");
        const key = `wedding-uploads/${nanoid(12)}-${input.filename}`;
        // Return a placeholder; actual upload happens via direct PUT
        return { key, uploadUrl: `/api/upload/${key}` };
      }),
  }),
});

export type AppRouter = typeof appRouter;
