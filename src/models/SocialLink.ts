import { Schema, model } from "mongoose";

export interface ISocialLink {
  id: string;
  label: string;
  href: string;
  icon: "github" | "linkedin" | "twitter" | "email" | "phone" | "instagram" | "resume";
  isPlaceholder?: boolean;
}

const socialLinkSchema = new Schema<ISocialLink>(
  {
    id: { type: String, required: true, unique: true },
    label: { type: String, required: true },
    href: { type: String, required: true },
    icon: {
      type: String,
      enum: ["github", "linkedin", "twitter", "email", "phone", "instagram", "resume"],
      required: true,
    },
    isPlaceholder: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const SocialLink = model<ISocialLink>("SocialLink", socialLinkSchema);
