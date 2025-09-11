import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  const data = await request.json();

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "documentbuilder51@gmail.com",
    },
  });

  await transporter.sendMail({
    from: "documentbuilder51@gmail.com",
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
