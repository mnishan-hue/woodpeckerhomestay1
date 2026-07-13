import { z } from 'zod';

// Mirrors the server-side InquiryInput validation (see lib/db/src/schema/inquiries.ts)
export const insertInquirySchema = z.object({
  name: z.string().min(1),
  phone: z.string().min(10, 'Please enter a valid phone number'),
  checkIn: z.string().min(1),
  checkOut: z.string().min(1),
  guests: z.coerce.number().min(1, 'At least 1 guest is required'),
  message: z.string().optional(),
});

export type InsertInquiry = z.infer<typeof insertInquirySchema>;
