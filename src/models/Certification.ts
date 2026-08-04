import { Schema, model } from "mongoose";

export interface ICertification {
  title: string;
  issuer: string;
  issueDate: string;
  credentialUrl?: string;
  credentialId?: string;
  image?: string;
}

const certificationSchema = new Schema<ICertification>(
  {
    title: { type: String, required: true },
    issuer: { type: String, required: true },
    issueDate: { type: String, required: true },
    credentialUrl: { type: String },
    credentialId: { type: String },
    image: { type: String },
  },
  { timestamps: true }
);

export const Certification = model<ICertification>("Certification", certificationSchema);
