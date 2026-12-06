import { z } from 'zod';

export const ReportSchema = z.object({
  type: z.enum(['Stagnant Water', 'Open Drain', 'Water Container', 'Tire', 'Garbage', 'Other']),
  description: z.string().min(10).max(500),
  lat: z.number(),
  lng: z.number(),
  imageUrl: z.string().url(),
});
