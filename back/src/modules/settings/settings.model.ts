import { Schema, model, type InferSchemaType } from 'mongoose';

const settingsSchema = new Schema({
  heroImage: { type: String, default: '' },
  domesticImage: { type: String, default: '' },
  foreignImage: { type: String, default: '' },
  contact: {
    phone: { type: String, default: '021-56423464' },
    address: { type: String, default: 'تهران، خیابان ولیعصر، پلاک 134' },
    telegram: { type: String, default: '' },
    instagram: { type: String, default: '' },
  },
  // Placeholders until the agency provides real details.
  paymentInstructions: {
    cardNumber: { type: String, default: '' },
    cardHolder: { type: String, default: '' },
    bankName: { type: String, default: '' },
    description: { type: String, default: '' },
  },
});

export type SettingsDoc = InferSchemaType<typeof settingsSchema>;
export const Settings = model('Settings', settingsSchema);
