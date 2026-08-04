import { Schema, model } from "mongoose";

export interface IProfile {
  name: string;
  displayName: string;
  role: string;
  roles: string[];
  status: string;
  university: string;
  cgpa: string;
  semester: string;
  location: string;
  summary: string;
  shortBio: string;
}

// Singleton document — there is only ever one profile.
const profileSchema = new Schema<IProfile>(
  {
    name: { type: String, required: true },
    displayName: { type: String, required: true },
    role: { type: String, required: true },
    roles: { type: [String], default: [] },
    status: { type: String, required: true },
    university: { type: String, required: true },
    cgpa: { type: String, required: true },
    semester: { type: String, required: true },
    location: { type: String, required: true },
    summary: { type: String, required: true },
    shortBio: { type: String, required: true },
  },
  { timestamps: true }
);

export const Profile = model<IProfile>("Profile", profileSchema);
