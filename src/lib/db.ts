import "server-only";
import postgres from "postgres";

// All queries use tagged templates, so values are always sent as parameters
// (no SQL injection from form input).

export const hasDatabase = Boolean(process.env.DATABASE_URL);

const globalForDb = globalThis as unknown as { sql?: postgres.Sql };

export const sql: postgres.Sql | null = hasDatabase
  ? globalForDb.sql ??
    postgres(process.env.DATABASE_URL!, {
      ssl: process.env.DATABASE_URL!.includes("localhost") ? false : "require",
      max: 3,
      idle_timeout: 20,
      prepare: false,
    })
  : null;

if (sql && process.env.NODE_ENV !== "production") globalForDb.sql = sql;

export type LeadStatus = "NEW" | "CONTACTED" | "CONVERTED" | "CLOSED";
export const LEAD_STATUSES: LeadStatus[] = ["NEW", "CONTACTED", "CONVERTED", "CLOSED"];

export type Lead = {
  id: string;
  created_at: Date;
  name: string;
  phone: string;
  email: string | null;
  service: string;
  package: string | null;
  time_slot: string | null;
  city: string | null;
  event_date: string | null;
  message: string | null;
  source: string;
  status: LeadStatus;
};

let ready: Promise<unknown> | null = null;

export function ensureTable() {
  if (!sql) return Promise.resolve();
  ready ??= sql`
    CREATE TABLE IF NOT EXISTS leads (
      id BIGSERIAL PRIMARY KEY,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
      name VARCHAR(80) NOT NULL,
      phone VARCHAR(15) NOT NULL,
      email VARCHAR(120),
      service VARCHAR(60) NOT NULL,
      package VARCHAR(80),
      time_slot VARCHAR(20),
      city VARCHAR(60),
      event_date VARCHAR(30),
      message VARCHAR(1500),
      source VARCHAR(40) NOT NULL,
      status VARCHAR(12) NOT NULL DEFAULT 'NEW' CHECK (status IN ('NEW','CONTACTED','CONVERTED','CLOSED')),
      ip_hash VARCHAR(64)
    )`.catch((e) => {
    ready = null;
    throw e;
  });
  return ready;
}
