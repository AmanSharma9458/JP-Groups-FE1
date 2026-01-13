import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

async function seedDatabase() {
  const existingNews = await storage.getNews();
  if (existingNews.length === 0) {
    await storage.createNews({
      title: "University Ranked #1 in Innovation",
      content: "For the fifth consecutive year, our university has been recognized as the leader in academic innovation...",
      category: "news",
      imageUrl: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1"
    });
    await storage.createNews({
      title: "Annual Science Symposium",
      content: "Join us for a day of discovery and discussion with leading scientists from around the globe.",
      category: "event",
      imageUrl: "https://images.unsplash.com/photo-1562774053-701939374585"
    });
    await storage.createNews({
      title: "New Arts Center Opening",
      content: "We are proud to announce the opening of our state-of-the-art Arts Center next month.",
      category: "news",
      imageUrl: "https://images.unsplash.com/photo-1519452635265-7b1fbfd1e4d6"
    });
  }

  const existingPrograms = await storage.getPrograms();
  if (existingPrograms.length === 0) {
    await storage.createProgram({
      title: "Computer Science",
      description: "A comprehensive program covering algorithms, AI, and software engineering.",
      department: "Engineering",
      degreeLevel: "BS"
    });
    await storage.createProgram({
      title: "Business Administration",
      description: "Prepare for leadership roles in the global marketplace.",
      department: "Business",
      degreeLevel: "MBA"
    });
     await storage.createProgram({
      title: "Psychology",
      description: "Understanding human behavior and mental processes.",
      department: "Social Sciences",
      degreeLevel: "BS"
    });
  }

  const existingFaculty = await storage.getFaculty();
  if (existingFaculty.length === 0) {
    await storage.createFaculty({
      name: "Dr. Sarah Johnson",
      title: "Professor of Computer Science",
      department: "Engineering",
      bio: "Expert in Artificial Intelligence and Machine Learning with over 20 years of experience.",
      imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2"
    });
    await storage.createFaculty({
      name: "Prof. Robert Chen",
      title: "Chair, Department of Business",
      department: "Business",
      bio: "Former CEO with a passion for teaching ethical leadership.",
      imageUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a"
    });
     await storage.createFaculty({
      name: "Dr. Emily Davis",
      title: "Associate Professor of Physics",
      department: "Science",
      bio: "Award-winning researcher in quantum mechanics.",
      imageUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956"
    });
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Seed data
  await seedDatabase();

  app.get(api.news.list.path, async (req, res) => {
    const news = await storage.getNews();
    res.json(news);
  });

  app.get(api.news.get.path, async (req, res) => {
    const item = await storage.getNewsItem(Number(req.params.id));
    if (!item) {
      return res.status(404).json({ message: 'News item not found' });
    }
    res.json(item);
  });

  app.get(api.programs.list.path, async (req, res) => {
    const programs = await storage.getPrograms();
    res.json(programs);
  });

  app.get(api.faculty.list.path, async (req, res) => {
    const faculty = await storage.getFaculty();
    res.json(faculty);
  });

  app.post(api.inquiries.create.path, async (req, res) => {
    try {
      const input = api.inquiries.create.input.parse(req.body);
      const inquiry = await storage.createInquiry(input);
      res.status(201).json(inquiry);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  return httpServer;
}
