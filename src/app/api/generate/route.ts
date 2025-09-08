import { Document, Packer, Paragraph, TextRun } from "docx";
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import PDFDocument from "pdfkit";

export async function POST(request: Request) {
  const data = await request.json();

  // Generar DOCX
  const doc = new Document({
    sections: [
      {
        children: [
          new Paragraph({
            children: [new TextRun(data.text)],
          }),
        ],
      },
    ],
  });
  const docxBuffer = await Packer.toBuffer(doc);

  // Generar PDF
  const pdfDoc = new PDFDocument();
  const pdfChunks: Buffer[] = [];
  pdfDoc.on("data", (chunk: Buffer) => pdfChunks.push(chunk));
  pdfDoc.text(data.text);
  pdfDoc.end();
  await new Promise((resolve) => pdfDoc.on("end", resolve));
  const pdfBuffer = Buffer.concat(pdfChunks);

  // Enviar email
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: data.email,
    subject: "Certificación Laboral",
    text: "Adjunto el documento solicitado.",
    attachments: [
      { filename: "certificacion.docx", content: docxBuffer },
      { filename: "certificacion.pdf", content: pdfBuffer },
    ],
  });

  return NextResponse.json({ ok: true });
}
