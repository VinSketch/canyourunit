import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

/**
 * Search for games by title. Returns up to 10 matching games.
 * If no query is provided, returns the top 10 games.
 */
export const search = query({
  args: {
    query: v.string(),
  },
  handler: async (ctx, args) => {
    if (args.query.trim() === "") {
      // Return top 10 games when no query
      return await ctx.db.query("games").take(10);
    }

    // Use search index for title matching
    return await ctx.db
      .query("games")
      .withSearchIndex("search_title", (q) => q.search("title", args.query))
      .take(10);
  },
});

/**
 * Get a single game by ID.
 */
export const get = query({
  args: {
    id: v.id("games"),
  },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

/**
 * Seed the database with popular/demanding games.
 * Checks if games already exist before inserting to avoid duplicates.
 */
export const seed = mutation({
  args: {},
  handler: async (ctx) => {
    const games = [
      {
        title: "Cyberpunk 2077",
        minRam: 8,
        recRam: 12,
        minCpu: "Intel Core i5-3570K / AMD FX-8310",
        recCpu: "Intel Core i7-4790 / AMD Ryzen 3 3200G",
        minGpu: "NVIDIA GeForce GTX 970 / AMD Radeon RX 470",
        recGpu: "NVIDIA GeForce RTX 2060 / AMD Radeon RX 5700 XT",
      },
      {
        title: "Red Dead Redemption 2",
        minRam: 8,
        recRam: 12,
        minCpu: "Intel Core i5-2500K / AMD FX-6300",
        recCpu: "Intel Core i7-4770K / AMD Ryzen 5 1500X",
        minGpu: "NVIDIA GeForce GTX 770 / AMD Radeon R9 280",
        recGpu: "NVIDIA GeForce GTX 1060 / AMD Radeon RX 480",
      },
      {
        title: "Grand Theft Auto V",
        minRam: 4,
        recRam: 8,
        minCpu: "Intel Core 2 Quad Q6600 / AMD Phenom 9850",
        recCpu: "Intel Core i5-3470 / AMD FX-8350",
        minGpu: "NVIDIA GeForce 9800 GT / AMD Radeon HD 4870",
        recGpu: "NVIDIA GeForce GTX 660 / AMD Radeon HD 7870",
      },
      {
        title: "The Witcher 3: Wild Hunt",
        minRam: 6,
        recRam: 8,
        minCpu: "Intel Core i5-2500K / AMD Phenom II X4 940",
        recCpu: "Intel Core i7-3770 / AMD FX-8350",
        minGpu: "NVIDIA GeForce GTX 660 / AMD Radeon HD 7870",
        recGpu: "NVIDIA GeForce GTX 770 / AMD Radeon R9 290",
      },
      {
        title: "Counter-Strike 2",
        minRam: 8,
        recRam: 16,
        minCpu: "Intel Core i5-750 / AMD Phenom II X4 965",
        recCpu: "Intel Core i5-9400F / AMD Ryzen 5 2600X",
        minGpu: "NVIDIA GeForce GTX 650 / AMD Radeon HD 7750",
        recGpu: "NVIDIA GeForce RTX 2060 / AMD Radeon RX 5600 XT",
      },
      {
        title: "Valorant",
        minRam: 4,
        recRam: 8,
        minCpu: "Intel Core 2 Duo E8400 / AMD Athlon 200GE",
        recCpu: "Intel Core i5-9400F / AMD Ryzen 5 2600X",
        minGpu: "Intel HD 4000 / AMD Radeon R5 200",
        recGpu: "NVIDIA GeForce GTX 1050 Ti / AMD Radeon R7 370",
      },
      {
        title: "Hogwarts Legacy",
        minRam: 16,
        recRam: 32,
        minCpu: "Intel Core i5-6600 / AMD Ryzen 5 1400",
        recCpu: "Intel Core i7-8700 / AMD Ryzen 5 3600",
        minGpu: "NVIDIA GeForce GTX 960 / AMD Radeon RX 470",
        recGpu: "NVIDIA GeForce RTX 2080 / AMD Radeon RX 5700 XT",
      },
      {
        title: "Elden Ring",
        minRam: 12,
        recRam: 16,
        minCpu: "Intel Core i5-8400 / AMD Ryzen 3 3300X",
        recCpu: "Intel Core i7-8700K / AMD Ryzen 5 3600X",
        minGpu: "NVIDIA GeForce GTX 1060 / AMD Radeon RX 580",
        recGpu: "NVIDIA GeForce GTX 1070 / AMD Radeon RX Vega 56",
      },
      {
        title: "Starfield",
        minRam: 16,
        recRam: 32,
        minCpu: "AMD Ryzen 5 2600X / Intel Core i7-6800K",
        recCpu: "AMD Ryzen 5 3600X / Intel Core i5-10600K",
        minGpu: "AMD Radeon RX 5700 / NVIDIA GeForce GTX 1070 Ti",
        recGpu: "AMD Radeon RX 6800 XT / NVIDIA GeForce RTX 2080",
      },
      {
        title: "Baldur's Gate 3",
        minRam: 8,
        recRam: 16,
        minCpu: "Intel Core i5-4690 / AMD FX-8350",
        recCpu: "Intel Core i7-8700K / AMD Ryzen 5 3600",
        minGpu: "NVIDIA GeForce GTX 970 / AMD Radeon RX 480",
        recGpu: "NVIDIA GeForce RTX 2060 Super / AMD Radeon RX 5700 XT",
      },
      {
        title: "Call of Duty: Modern Warfare III",
        minRam: 8,
        recRam: 16,
        minCpu: "Intel Core i5-6600 / AMD Ryzen 5 1400",
        recCpu: "Intel Core i7-8700K / AMD Ryzen 7 2700X",
        minGpu: "NVIDIA GeForce GTX 960 / AMD Radeon RX 470",
        recGpu: "NVIDIA GeForce RTX 3060 / AMD Radeon RX 6600 XT",
      },
      {
        title: "Forza Horizon 5",
        minRam: 8,
        recRam: 16,
        minCpu: "Intel Core i5-4460 / AMD Ryzen 3 1200",
        recCpu: "Intel Core i5-8400 / AMD Ryzen 5 1500X",
        minGpu: "NVIDIA GeForce GTX 970 / AMD Radeon RX 470",
        recGpu: "NVIDIA GeForce RTX 3080 / AMD Radeon RX 6800 XT",
      },
      {
        title: "Apex Legends",
        minRam: 6,
        recRam: 8,
        minCpu: "Intel Core i3-6300 / AMD FX-4350",
        recCpu: "Intel Core i5-3570K / AMD Ryzen 5 1500X",
        minGpu: "NVIDIA GeForce GT 640 / AMD Radeon HD 7730",
        recGpu: "NVIDIA GeForce GTX 970 / AMD Radeon R9 290",
      },
      {
        title: "Diablo IV",
        minRam: 8,
        recRam: 16,
        minCpu: "Intel Core i5-2500K / AMD FX-8350",
        recCpu: "Intel Core i5-4670K / AMD Ryzen 5 1600",
        minGpu: "NVIDIA GeForce GTX 660 / AMD Radeon R9 280",
        recGpu: "NVIDIA GeForce RTX 2060 / AMD Radeon RX 5700 XT",
      },
      {
        title: "Alan Wake 2",
        minRam: 16,
        recRam: 32,
        minCpu: "Intel Core i5-7600K / AMD Ryzen 5 2600",
        recCpu: "Intel Core i7-10700K / AMD Ryzen 7 3700X",
        minGpu: "NVIDIA GeForce RTX 2060 / AMD Radeon RX 6600",
        recGpu: "NVIDIA GeForce RTX 4070 / AMD Radeon RX 7800 XT",
      },
    ];

    let insertedCount = 0;

    for (const game of games) {
      // Check if game already exists by searching for exact title
      const existing = await ctx.db
        .query("games")
        .withSearchIndex("search_title", (q) => q.search("title", game.title))
        .first();

      // Only insert if no exact match found
      if (!existing || existing.title !== game.title) {
        await ctx.db.insert("games", game);
        insertedCount++;
      }
    }

    return { inserted: insertedCount, total: games.length };
  },
});
