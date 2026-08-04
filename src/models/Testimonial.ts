import { Schema, model } from "mongoose";

export interface ITestimonial {
  name: string;
  role: string;
  company: string;
  quote: string;
  avatar?: string;
}

const testimonialSchema = new Schema<ITestimonial>(
  {
    name: { type: String, required: true },
    role: { type: String, required: true },
    company: { type: String, required: true },
    quote: { type: String, required: true },
    avatar: { type: String },
  },
  { timestamps: true }
);

export const Testimonial = model<ITestimonial>("Testimonial", testimonialSchema);
