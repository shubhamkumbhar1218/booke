import dotenv from "dotenv";
dotenv.config();

import { Resend } from "resend";

if (!process.env.RESEND_API_KEY) {
  throw new Error("RESEND_API_KEY is missing from .env");
}

const resend = new Resend(process.env.RESEND_API_KEY);

const sendEmail = async ({ to, subject, html }) => {
  try {
    const { data, error } = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL,
      to: [to],
      subject,
      html,
    });

    if (error) {
      console.error("RESEND ERROR:", error);
      throw new Error(error.message);
    }

    console.log("EMAIL SENT:", data);

    return data;
  } catch (error) {
    console.error("EMAIL SEND ERROR:", error);
    throw error;
  }
};

export default sendEmail;