import { z } from 'zod';

const url = z.string().trim().max(500);
export const updateSettingsBody = z
  .object({
    heroImage: url,
    domesticImage: url,
    foreignImage: url,
    contact: z.object({ phone: z.string().trim().max(30), address: z.string().trim().max(300), telegram: url, instagram: url }).partial(),
    paymentInstructions: z
      .object({ cardNumber: z.string().trim().max(30), cardHolder: z.string().trim().max(100), bankName: z.string().trim().max(100), description: z.string().trim().max(500) })
      .partial(),
  })
  .partial();
