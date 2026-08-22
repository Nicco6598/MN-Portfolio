import type { NextApiRequest, NextApiResponse } from "next";
import nodemailer from "nodemailer";
import type SMTPTransport from "nodemailer/lib/smtp-transport";
import { z } from "zod";

const contactPayloadSchema = z
  .object({
    email: z.string().trim().email().max(320),
    message: z.string().trim().min(1).max(10_000),
    selectedProject: z.string().trim().max(120).optional(),
  })
  .strict();

export const config = {
  api: {
    bodyParser: {
      sizeLimit: "16kb",
    },
  },
};

async function sendEmail(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res
      .status(405)
      .json({ success: false, error: "Metodo non consentito" });
  }

  const parsedPayload = contactPayloadSchema.safeParse(req.body);
  if (!parsedPayload.success) {
    return res
      .status(400)
      .json({ success: false, error: "Dati del modulo non validi" });
  }

  const { email, message, selectedProject } = parsedPayload.data;
  const smtpHost = process.env.SMTP_HOST;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const smtpPort = Number.parseInt(process.env.SMTP_PORT ?? "587", 10);

  if (
    !smtpHost ||
    !smtpUser ||
    !smtpPass ||
    !Number.isInteger(smtpPort) ||
    smtpPort < 1 ||
    smtpPort > 65_535
  ) {
    console.error("Configurazione SMTP incompleta o non valida");
    return res
      .status(500)
      .json({ success: false, error: "Servizio email non disponibile" });
  }

  // Configura il trasportatore SMTP di Nodemailer
  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: process.env.SMTP_SECURE === "true" || smtpPort === 465,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  } satisfies SMTPTransport.Options);

  // Configura le opzioni dell'email
  const mailOptions = {
    from: `"Portfolio Modulo Contatti" <${smtpUser}>`,
    to: process.env.CONTACT_TO ?? "nicco6598@gmail.com",
    replyTo: email,
    subject: "Nuovo messaggio dal sito web",
    text: `Email: ${email}\n\nMessaggio:\n${message}\n\nProgetto Selezionato: ${selectedProject || "Nessun progetto selezionato"}`,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log("Messaggio inviato", { messageId: info.messageId });
    return res.status(200).json({ success: true });
  } catch (error) {
    console.error("Errore durante l'invio dell'email", {
      errorType: error instanceof Error ? error.name : "UnknownError",
    });
    return res
      .status(500)
      .json({ success: false, error: "Errore durante l'invio dell'email" });
  }
}

export default sendEmail;
