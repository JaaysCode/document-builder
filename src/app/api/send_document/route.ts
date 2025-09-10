import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  const data = await request.json();

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "jpcardonab0520@gmail.com",
      pass: "Denverelgato1612*",
    },
  });

  await transporter.sendMail({
    from: "pdfbuilderjp@gmail.com",
    to: data.email,
    subject: "Certificación laboral",
    text: "Adjunto el documento solicitado",
    attachments: [
      {
        filename: "certificacion-laboral.pdf",
        content: "pdfBuffer",
      },
      {
        filename: "certificacion-laboral.docx",
        content: "docxBuffer",
      },
    ],
  });

  return NextResponse.json({ ok: true });
}
