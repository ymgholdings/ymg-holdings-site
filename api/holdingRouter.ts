import { randomBytes } from "node:crypto";
import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { holdingEnquiries } from "@db/schema";
import { createRouter, publicQuery } from "./middleware";
import { getDb } from "./queries/connection";

const attempts = new Map<string, { count: number; resetAt: number }>();

function reference() {
  return `YMG-${new Date().getUTCFullYear()}-${randomBytes(4).toString("hex").toUpperCase()}`;
}

function checkRateLimit(request: Request) {
  const ip = request.headers.get("cf-connecting-ip")?.trim()
    || request.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
    || "local";
  const now = Date.now();
  const current = attempts.get(ip);
  if (!current || current.resetAt <= now) {
    attempts.set(ip, { count: 1, resetAt: now + 10 * 60 * 1000 });
    return;
  }
  if (current.count >= 5) {
    throw new TRPCError({
      code: "TOO_MANY_REQUESTS",
      message: "Too many attempts. Please wait ten minutes and try again.",
    });
  }
  current.count += 1;
}

const optionalText = (max: number) => z.string().trim().max(max).optional().default("");

export const holdingRouter = createRouter({
  enquiry: publicQuery
    .input(z.object({
      topic: z.enum(["SDVOB subcontracting", "Investment discussion", "Partnership", "General inquiry"]),
      name: z.string().trim().min(2).max(160),
      email: z.string().trim().email().max(320),
      organization: optionalText(240),
      message: z.string().trim().min(20).max(5000),
      consent: z.literal(true),
      website: z.string().max(200).optional().default(""),
    }))
    .mutation(async ({ ctx, input }) => {
      checkRateLimit(ctx.req);
      const ref = reference();
      if (input.website) return { reference: ref };
      await getDb().insert(holdingEnquiries).values({
        reference: ref,
        topic: input.topic,
        name: input.name,
        email: input.email,
        organization: input.organization,
        message: input.message,
      });
      return { reference: ref };
    }),
});
