import { Schema, model, type InferSchemaType } from 'mongoose';

const userSchema = new Schema(
  {
    phone: { type: String, required: true, unique: true, match: /^09\d{9}$/ },
    fullName: { type: String, required: true, trim: true },
    email: { type: String, trim: true, lowercase: true },
    birthDate: { type: Date },
    avatarUrl: { type: String },
    nationalId: { type: String },
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
  },
  { timestamps: true },
);

export type UserDoc = InferSchemaType<typeof userSchema>;
export const User = model('User', userSchema);
