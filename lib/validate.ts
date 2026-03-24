import { z } from 'zod';

export const contactSchema = z.object({
  name: z.string().min(2, 'Please enter your full name').max(80),
  email: z.string().email('Enter a valid email address'),
  projectType: z.enum(['full-home', 'hall', 'bedroom', 'kitchen', 'entrance', 'other']),
  budget: z.enum(['under-5l', '5l-10l', '10l-20l', 'above-20l', 'not-sure']),
  message: z.string().min(20, 'Please tell us more about your project').max(1000),
  honeypot: z.string().max(0).optional(),
});

export type ContactPayload = z.infer<typeof contactSchema>;
