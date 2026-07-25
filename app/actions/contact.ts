'use server'

import { z } from 'zod'
import { profile } from '@/lib/profile'

const schema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.').max(120),
  email: z.string().trim().email('Please enter a valid email.'),
  message: z.string().trim().min(10, 'Message should be at least 10 characters.').max(4000),
})

export type ContactState = {
  status: 'idle' | 'sent' | 'error' | 'fallback'
  message?: string
  fieldErrors?: Partial<Record<'name' | 'email' | 'message', string>>
}

export async function sendContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const parsed = schema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    message: formData.get('message'),
  })

  if (!parsed.success) {
    const f = parsed.error.flatten().fieldErrors
    return {
      status: 'error',
      message: 'Please fix the highlighted fields.',
      fieldErrors: {
        name: f.name?.[0],
        email: f.email?.[0],
        message: f.message?.[0],
      },
    }
  }

  const { name, email, message } = parsed.data
  const apiKey = process.env.RESEND_API_KEY

  // No email provider configured → tell the client to open a prefilled mailto.
  if (!apiKey) return { status: 'fallback' }

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: process.env.RESEND_FROM || 'Portfolio <onboarding@resend.dev>',
        to: [profile.email],
        reply_to: email,
        subject: `Portfolio message from ${name}`,
        text: `From: ${name} <${email}>\n\n${message}`,
      }),
      cache: 'no-store',
    })

    if (!res.ok) {
      return {
        status: 'error',
        message: 'Something went wrong sending your message. Please email me directly.',
      }
    }

    return { status: 'sent', message: 'Thanks — your message is on its way.' }
  } catch {
    return {
      status: 'error',
      message: 'Network error. Please email me directly.',
    }
  }
}
