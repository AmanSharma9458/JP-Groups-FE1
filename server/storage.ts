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
    const [inquiry] = await db.insert(inquiries).values(item).returning();
    return inquiry;
  }

  async createNews(item: InsertNews): Promise<News> {
    const [newItem] = await db.insert(news).values(item).returning();
    return newItem;
  }

  async createProgram(item: InsertProgram): Promise<Program> {
    const [newItem] = await db.insert(programs).values(item).returning();
    return newItem;
  }

  async createFaculty(item: InsertFaculty): Promise<Faculty> {
    const [newItem] = await db.insert(faculty).values(item).returning();
    return newItem;
  }
}

export const storage = new DatabaseStorage();
