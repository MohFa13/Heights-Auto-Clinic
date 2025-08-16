import { z } from "zod";

// Simple booking type for in-memory storage
export interface Booking {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  vehicleMake: string;
  vehicleModel: string;
  vehicleYear: number;
  serviceType: string;
  description?: string;
  preferredDate: string;
  preferredTime: string;
  status: string;
  createdAt: string;
}

export const insertBookingSchema = z.object({
  customerName: z.string().min(2, "Name must be at least 2 characters"),
  customerEmail: z.string().email("Please enter a valid email address"),
  customerPhone: z.string().min(10, "Please enter a valid phone number"),
  vehicleMake: z.string().min(1, "Vehicle make is required"),
  vehicleModel: z.string().min(1, "Vehicle model is required"),
  vehicleYear: z.number().min(1990, "Year must be 1990 or later").max(new Date().getFullYear() + 1, "Invalid year"),
  serviceType: z.string().min(1, "Service type is required"),
  description: z.string().optional(),
  preferredDate: z.string().refine((date) => {
    const selectedDate = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return selectedDate >= today;
  }, "Date must be today or in the future"),
  preferredTime: z.string().min(1, "Preferred time is required"),
});

export type InsertBooking = z.infer<typeof insertBookingSchema>;