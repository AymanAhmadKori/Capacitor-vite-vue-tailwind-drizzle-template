import {
  CapacitorSQLite,
  SQLiteConnection,
  type SQLiteDBConnection,
} from "@capacitor-community/sqlite";
import { drizzle } from "drizzle-orm/sqlite-proxy";
import * as schema from "./schema";
import migrations from "@db/migrations/migrations.js";
import { Capacitor } from "@capacitor/core";

type DrizzleDb = ReturnType<typeof createDrizzleInstance>;

const DB_NAME = "app";
const sqlite = new SQLiteConnection(CapacitorSQLite);
let dbInstance: DrizzleDb | null = null;
let initPromise: Promise<DrizzleDb> | null = null;

function createDrizzleInstance(dbConn: SQLiteDBConnection) {
  return drizzle(
    async (sql, params, method) => {
      if (method === "run") {
        await dbConn.run(sql, params);
        return { rows: [] };
      }
      const res = await dbConn.query(sql, params);
      const rows = (res.values ?? []).map((row) => Object.values(row));
      return { rows: method === "get" ? rows[0] : rows };
    },
    { schema },
  );
}

function getMigrationKey(idx: number): string {
  return `m${String(idx).padStart(4, "0")}`;
}

async function runPendingMigrations(dbConn: SQLiteDBConnection) {
  await dbConn.execute(`
    CREATE TABLE IF NOT EXISTS __app_migrations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      tag TEXT NOT NULL UNIQUE,
      applied_at INTEGER NOT NULL
    );
  `);

  const appliedRes = await dbConn.query(`SELECT tag FROM __app_migrations;`);
  const appliedTags = new Set(
    (appliedRes.values ?? []).map((r) => String(r.tag)),
  );

  const migrationMap = migrations.migrations as Record<string, string>;

  for (const entry of migrations.journal.entries) {
    if (appliedTags.has(entry.tag)) continue;

    const key = getMigrationKey(entry.idx);
    const sqlContent = migrationMap[key];
    if (!sqlContent) continue;

    const statements = sqlContent
      .split("--> statement-breakpoint")
      .map((s) => s.trim())
      .filter(Boolean);

    for (const stmt of statements) {
      await dbConn.execute(stmt);
    }

    await dbConn.run(
      `INSERT INTO __app_migrations (tag, applied_at) VALUES (?, ?);`,
      [entry.tag, Date.now()],
    );
  }
}

export async function initDatabase(): Promise<DrizzleDb> {
  if (dbInstance) return dbInstance;
  if (initPromise) return initPromise;

  initPromise = (async () => {
    const isWeb = Capacitor.getPlatform() === "web";

    if (isWeb) {
      await customElements.whenDefined("jeep-sqlite");
      if (!document.querySelector("jeep-sqlite")) {
        throw new Error("jeep-sqlite element not found");
      }

      await sqlite.initWebStore();
    }

    const isConn = await sqlite.isConnection(DB_NAME, false);
    const dbConn = isConn.result
      ? await sqlite.retrieveConnection(DB_NAME, false)
      : await sqlite.createConnection(
          DB_NAME,
          false,
          "no-encryption",
          1,
          false,
        );

    if (!(await dbConn.isDBOpen()).result) {
      await dbConn.open();
    }

    await runPendingMigrations(dbConn);

    if (isWeb) {
      await sqlite.saveToStore(DB_NAME);
    }

    dbInstance = createDrizzleInstance(dbConn);
    return dbInstance;
  })();

  try {
    return await initPromise;
  } finally {
    initPromise = null;
  }
}

// export async function initDatabase(): Promise<DrizzleDb> {
//   if (dbInstance) return dbInstance;
//   if (initPromise) return initPromise;

//   initPromise = (async () => {
//     const isConn = await sqlite.isConnection("app.db", false);
//     const dbConn = isConn.result
//       ? await sqlite.retrieveConnection("app.db", false)
//       : await sqlite.createConnection(
//           "app.db",
//           false,
//           "no-encryption",
//           1,
//           false,
//         );

//     if (!(await dbConn.isDBOpen()).result) {
//       await dbConn.open();
//     }

//     await runPendingMigrations(dbConn);

//     dbInstance = createDrizzleInstance(dbConn);
//     return dbInstance;
//   })();

//   try {
//     return await initPromise;
//   } finally {
//     initPromise = null;
//   }
// }

export const db: DrizzleDb = new Proxy({} as DrizzleDb, {
  get(_target, prop, receiver) {
    if (!dbInstance) {
      throw new Error(
        "Database is not initialized. Call initDatabase() first.",
      );
    }
    const value = Reflect.get(dbInstance, prop, receiver);
    return typeof value === "function" ? value.bind(dbInstance) : value;
  },
});
