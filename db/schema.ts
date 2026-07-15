import { pgTable, serial, text, timestamp, integer, boolean } from "drizzle-orm/pg-core";

// 1. "projects" (id, title, description, category, image_url, location, created_at)
export const projects = pgTable("projects", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  category: text("category").notNull(), // e.g., 'painting', 'decoration', 'renovation'
  imageUrl: text("image_url"),
  location: text("location"),
  createdAt: timestamp("created_at").defaultNow(),
});

// 2. "quote_requests" (id, client_name, client_email, client_phone, service_type, description, budget, status, created_at)
export const quoteRequests = pgTable("quote_requests", {
  id: serial("id").primaryKey(),
  clientName: text("client_name").notNull(),
  clientEmail: text("client_email").notNull(),
  clientPhone: text("client_phone"),
  serviceType: text("service_type").notNull(), // e.g., 'painting', 'decoration', 'renovation', etc.
  description: text("description").notNull(),
  budget: text("budget"),
  status: text("status").notNull().default("pending"), // 'pending', 'reviewed', 'contacted', 'accepted', 'declined'
  createdAt: timestamp("created_at").defaultNow(),
});

// 3. "messages" (id, name, email, phone, subject, message_content, is_read, created_at)
export const messages = pgTable("messages", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  subject: text("subject"),
  messageContent: text("message_content").notNull(),
  isRead: boolean("is_read").notNull().default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// 4. "testimonials" (id, client_name, rating, comment, is_approved, created_at)
export const testimonials = pgTable("testimonials", {
  id: serial("id").primaryKey(),
  clientName: text("client_name").notNull(),
  rating: integer("rating").notNull(), // e.g., 1 to 5 stars
  comment: text("comment").notNull(),
  isApproved: boolean("is_approved").notNull().default(false),
  createdAt: timestamp("created_at").defaultNow(),
});
