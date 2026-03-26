import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import type { ContactFormData } from '@/types'

export const runtime = 'nodejs'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const escapeHtml = (value: string) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')

export async function POST(request: Request) {
  const smtpHost = process.env.SMTP_HOST
  const smtpPort = Number(process.env.SMTP_PORT || '465')
  const smtpSecure =
    process.env.SMTP_SECURE != null
      ? process.env.SMTP_SECURE === 'true'
      : smtpPort === 465
  const smtpUser = process.env.SMTP_USER
  const smtpPass = process.env.SMTP_PASS
  const fromEmail = process.env.CONTACT_FROM_EMAIL
  const toEmail = process.env.CONTACT_TO_EMAIL

  if (
    !smtpHost ||
    !smtpUser ||
    !smtpPass ||
    !fromEmail ||
    !toEmail ||
    Number.isNaN(smtpPort)
  ) {
    return NextResponse.json(
      { error: 'SMTP email service is not configured on the server.' },
      { status: 500 },
    )
  }

  let payload: ContactFormData
  try {
    payload = (await request.json()) as ContactFormData
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 })
  }

  const name = payload.name?.trim()
  const email = payload.email?.trim()
  const subject = payload.subject?.trim()
  const message = payload.message?.trim()
  const company = payload.company?.trim()
  const service = payload.service?.trim()

  if (!name || !email || !subject || !message) {
    return NextResponse.json(
      { error: 'Please fill in all required fields.' },
      { status: 400 },
    )
  }

  if (!emailPattern.test(email)) {
    return NextResponse.json(
      { error: 'Please provide a valid email address.' },
      { status: 400 },
    )
  }

  if (message.length < 20) {
    return NextResponse.json(
      { error: 'Message must be at least 20 characters long.' },
      { status: 400 },
    )
  }

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpSecure,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  })

  try {
    await transporter.sendMail({
      from: fromEmail,
      to: toEmail,
      replyTo: email,
      subject: `[Contact] ${subject}`,
      html: `
        <h2>New contact request</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Company:</strong> ${escapeHtml(company || '-')}</p>
        <p><strong>Service:</strong> ${escapeHtml(service || '-')}</p>
        <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(message).replaceAll('\n', '<br />')}</p>
      `,
      text: `New contact request

Name: ${name}
Email: ${email}
Company: ${company || '-'}
Service: ${service || '-'}
Subject: ${subject}

Message:
${message}`,
    })

    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json(
      { error: 'Failed to send email. Please try again shortly.' },
      { status: 502 },
    )
  }
}
