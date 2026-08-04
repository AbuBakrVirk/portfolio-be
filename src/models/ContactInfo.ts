import { Schema, model } from "mongoose";

export interface IContactInfo {
  email: string;
  phone: string;
  location: string;
  resumeUrl: string;
}

// Singleton document — there is only ever one contact info record.
const contactInfoSchema = new Schema<IContactInfo>(
  {
    email: { type: String, required: true },
    phone: { type: String, required: true },
    location: { type: String, required: true },
    resumeUrl: { type: String, required: true },
  },
  { timestamps: true }
);

export const ContactInfo = model<IContactInfo>("ContactInfo", contactInfoSchema);
