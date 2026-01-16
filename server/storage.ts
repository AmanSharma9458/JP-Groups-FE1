import { db } from "./db";
import {
  news, programs, faculty, inquiries,
  type News, type InsertNews,
  type Program, type InsertProgram,
  type Faculty, type InsertFaculty,
  type Inquiry, type InsertInquiry
} from "@shared/schema";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  getNews(): Promise<News[]>;
  getNewsItem(id: number): Promise<News | undefined>;
  getPrograms(): Promise<Program[]>;
  getFaculty(): Promise<Faculty[]>;
  createInquiry(inquiry: InsertInquiry): Promise<Inquiry>;
  // Admin/Seed methods
  createNews(item: InsertNews): Promise<News>;
  createProgram(item: InsertProgram): Promise<Program>;
  createFaculty(item: InsertFaculty): Promise<Faculty>;
}

function getInsertId(res: any): number {
  // Drizzle + mysql2 can return different shapes depending on versions
  if (res?.insertId != null) return Number(res.insertId);
  if (Array.isArray(res) && res[0]?.insertId != null) return Number(res[0].insertId);
  // Some drivers return: [{ insertId: ... }, fields]
  if (Array.isArray(res) && res[0]?.[0]?.insertId != null) return Number(res[0][0].insertId);
  return NaN;
}

export class DatabaseStorage implements IStorage {
  async getNews(): Promise<News[]> {
    return await db.select().from(news).orderBy(desc(news.date));
  }

  async getNewsItem(id: number): Promise<News | undefined> {
    const [item] = await db.select().from(news).where(eq(news.id, id));
    return item;
  }

  async getPrograms(): Promise<Program[]> {
    return await db.select().from(programs);
  }

  async getFaculty(): Promise<Faculty[]> {
    return await db.select().from(faculty);
  }

  async createInquiry(item: InsertInquiry): Promise<Inquiry> {
    const res = await db.insert(inquiries).values(item);
    const id = getInsertId(res);

    if (!Number.isFinite(id)) {
      // Fallback: return last inserted row by sorting (not perfect but avoids crash)
      const [row] = await db.select().from(inquiries).orderBy(desc(inquiries.id)).limit(1);
      if (!row) throw new Error("Failed to insert inquiry");
      return row;
    }

    const [row] = await db.select().from(inquiries).where(eq(inquiries.id, id));
    if (!row) throw new Error("Inserted inquiry not found");
    return row;
  }

  async createNews(item: InsertNews): Promise<News> {
    const res = await db.insert(news).values(item);
    const id = getInsertId(res);

    if (!Number.isFinite(id)) {
      const [row] = await db.select().from(news).orderBy(desc(news.id)).limit(1);
      if (!row) throw new Error("Failed to insert news");
      return row;
    }

    const [row] = await db.select().from(news).where(eq(news.id, id));
    if (!row) throw new Error("Inserted news not found");
    return row;
  }

  async createProgram(item: InsertProgram): Promise<Program> {
    const res = await db.insert(programs).values(item);
    const id = getInsertId(res);

    if (!Number.isFinite(id)) {
      const [row] = await db.select().from(programs).orderBy(desc(programs.id)).limit(1);
      if (!row) throw new Error("Failed to insert program");
      return row;
    }

    const [row] = await db.select().from(programs).where(eq(programs.id, id));
    if (!row) throw new Error("Inserted program not found");
    return row;
  }

  async createFaculty(item: InsertFaculty): Promise<Faculty> {
    const res = await db.insert(faculty).values(item);
    const id = getInsertId(res);

    if (!Number.isFinite(id)) {
      const [row] = await db.select().from(faculty).orderBy(desc(faculty.id)).limit(1);
      if (!row) throw new Error("Failed to insert faculty");
      return row;
    }

    const [row] = await db.select().from(faculty).where(eq(faculty.id, id));
    if (!row) throw new Error("Inserted faculty not found");
    return row;
  }
}

export const storage = new DatabaseStorage();
