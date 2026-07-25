import crypto from 'node:crypto'
import { revalidateTag, revalidatePath } from 'next/cache'
import type { NextRequest } from 'next/server'

// Optional instant-update path: point a GitHub webhook (push events) at
//   https://<site>/api/revalidate
// with the webhook "Secret" set to REVALIDATE_SECRET. On push we drop the
// cached GitHub data so the next request regenerates with fresh repos.
// Without this webhook the site still updates hourly via ISR.

function safeEqual(a: string, b: string) {
  const ab = Buffer.from(a)
  const bb = Buffer.from(b)
  if (ab.length !== bb.length) return false
  return crypto.timingSafeEqual(ab, bb)
}

export async function POST(req: NextRequest) {
  const secret = process.env.REVALIDATE_SECRET
  if (!secret) {
    return Response.json({ ok: false, error: 'REVALIDATE_SECRET not set' }, { status: 500 })
  }

  const body = await req.text()
  const signature = req.headers.get('x-hub-signature-256')
  const querySecret = new URL(req.url).searchParams.get('secret')

  let authorized = false
  if (signature) {
    const expected = 'sha256=' + crypto.createHmac('sha256', secret).update(body).digest('hex')
    authorized = safeEqual(signature, expected)
  } else if (querySecret) {
    authorized = safeEqual(querySecret, secret)
  }

  if (!authorized) {
    return Response.json({ ok: false, error: 'unauthorized' }, { status: 401 })
  }

  revalidateTag('github')
  revalidatePath('/')
  revalidatePath('/projects')

  return Response.json({ ok: true, revalidated: true, at: new Date().toISOString() })
}
