import { asyncHandler } from "../utils/asyncHandler.js";
import { ContactMessage } from "../models/ContactMessage.js";
import { sendContactNotification } from "../utils/sendEmail.js";
import type { ContactInput } from "../validations/contact.js";

export const createContactMessage = asyncHandler(async (req, res) => {
  const data = req.body as ContactInput;

  const emailSent = await sendContactNotification(data);

  await ContactMessage.create({ ...data, emailSent });

  res.status(201).json({
    success: true,
    message: emailSent
      ? "Message received — thanks for reaching out! I'll get back to you soon."
      : "Message received and saved. I'll get back to you soon.",
  });
});

export const listContactMessages = asyncHandler(async (_req, res) => {
  const messages = await ContactMessage.find().sort({ createdAt: -1 }).lean();
  res.json(messages);
});
