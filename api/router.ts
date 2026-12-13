import { createRouter, publicQuery } from "./middleware";
import { holdingRouter } from "./holdingRouter";

export const appRouter = createRouter({
  ping: publicQuery.query(() => ({ ok: true, ts: Date.now() })),
  holding: holdingRouter,
});

export type AppRouter = typeof appRouter;
