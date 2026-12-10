import type { z } from 'zod';
import { uploadFile } from '../../utils/blob.js';
import { Settings } from './settings.model.js';
import type { updateSettingsBody } from './settings.schema.js';

async function load() {
  return (await Settings.findOne()) ?? (await Settings.create({}));
}

function serialize(s: Awaited<ReturnType<typeof load>>) {
  return {
    heroImage: s.heroImage,
    domesticImage: s.domesticImage,
    foreignImage: s.foreignImage,
    contact: { phone: s.contact?.phone, address: s.contact?.address, telegram: s.contact?.telegram, instagram: s.contact?.instagram },
    paymentInstructions: {
      cardNumber: s.paymentInstructions?.cardNumber,
      cardHolder: s.paymentInstructions?.cardHolder,
      bankName: s.paymentInstructions?.bankName,
      description: s.paymentInstructions?.description,
    },
  };
}

export const getSettings = async () => serialize(await load());

export async function updateSettings(input: z.infer<typeof updateSettingsBody>) {
  const s = await load();
  const set: Record<string, string> = {};
  for (const key of ['heroImage', 'domesticImage', 'foreignImage'] as const) if (input[key] !== undefined) set[key] = input[key];
  for (const [group, values] of [['contact', input.contact], ['paymentInstructions', input.paymentInstructions]] as const) {
    for (const [k, v] of Object.entries(values ?? {})) if (typeof v === 'string') set[`${group}.${k}`] = v;
  }
  await Settings.updateOne({ _id: s._id }, { $set: set });
  return getSettings();
}

export async function uploadSettingsImage(file: Express.Multer.File): Promise<string> {
  return uploadFile('settings', file.originalname, file.buffer, file.mimetype);
}
