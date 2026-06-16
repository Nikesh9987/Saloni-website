import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'
import { QUESTIONS, calculateScore, buildEmailSummary } from '@/lib/questions'

export const runtime = 'nodejs'

// Rate-limit: simple in-memory (resets on cold start — good enough for personal use)
const recentSubmits = new Map<string, number>()

function getIp(req: NextRequest): string {
  return (
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    req.headers.get('x-real-ip') ??
    'unknown'
  )
}

export async function POST(req: NextRequest) {
  // ── Rate limit: 3 submissions per IP per hour ──
  const ip = getIp(req)
  const now = Date.now()
  const prev = recentSubmits.get(ip) ?? 0
  if (now - prev < 1000 * 60 * 20) {
    return NextResponse.json({ error: 'Please wait before submitting again.' }, { status: 429 })
  }
  recentSubmits.set(ip, now)

  // ── Parse body ──
  let body: { answers: Record<number, number | string> }
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 })
  }

  const { answers } = body
  if (!answers || typeof answers !== 'object') {
    return NextResponse.json({ error: 'Missing answers.' }, { status: 400 })
  }

  // ── Validate answer values ──
  for (const [key, val] of Object.entries(answers)) {
    const qId = parseInt(key)
    if (isNaN(qId) || qId < 1 || qId > 10) {
      return NextResponse.json({ error: 'Invalid question id.' }, { status: 400 })
    }
    if (typeof val === 'number' && (val < 1 || val > 5)) {
      return NextResponse.json({ error: 'Score out of range.' }, { status: 400 })
    }
    if (typeof val === 'string' && val.length > 50) {
      return NextResponse.json({ error: 'Text answer too long.' }, { status: 400 })
    }
  }

  // ── Calculate result ──
  const result = calculateScore(answers)
  const html   = buildEmailSummary(answers, result, QUESTIONS)

  // ── Send email via Resend ──
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.error('RESEND_API_KEY not set — skipping email')
    return NextResponse.json({ success: true, result, emailSent: false })
  }

  const resend = new Resend(apiKey)
  const toEmail = process.env.NOTIFY_EMAIL ?? 'nikeshmandal.07@gmail.com'
  const fromEmail = process.env.FROM_EMAIL ?? 'onboarding@resend.dev'

  try {
    await resend.emails.send({
      from: fromEmail,
      to:   toEmail,
      subject: `🌹 Saloni completed her cute experience — Score: ${result.average.toFixed(1)}/5 (${result.title})`,
      html,
    })
    return NextResponse.json({ success: true, result, emailSent: true })
  } catch (err) {
    console.error('Email send error:', err)
    // Still return success — don't block the user experience
    return NextResponse.json({ success: true, result, emailSent: false })
  }
}
