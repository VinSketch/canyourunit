import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  games: defineTable({
    title: v.string(),
    imageUrl: v.optional(v.string()),
    minRam: v.number(),
    recRam: v.number(),
    minCpu: v.string(),
    recCpu: v.string(),
    minGpu: v.string(),
    recGpu: v.string(),
  }).searchIndex("search_title", {
    searchField: "title",
  }),
});
