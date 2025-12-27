import { PrismaClient } from "./generated/prisma/client.ts";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";

const adapter = new PrismaBetterSqlite3({
  url: "file:./dev.db",
});

const prisma = new PrismaClient({
  adapter,
  log: [
    {
      emit: "event",
      level: "query",
    },
  ],
});
prisma.$on("query", (e) => {
  console.log(`${e.query} ${e.params}`);
});

await prisma.organization.create({
  data: {
    name: "Acme",
    types: {
      createMany: {
        data: [{ type: 1 }, { type: 10 }],
      },
    },
  },
});


const count = await prisma.organization.count({
  where: {
    types: {
      some: {
        type: {
          in: [1, 10],
        },
      },
    },
  },
});
console.log(
  "Organizations with types 1 or 10 (expected 1):",
  count // actual: 2
);
