import type { VercelRequest, VercelResponse } from '@vercel/node';

// Called once a day by Vercel Cron (see vercel.json). Free Supabase projects
// pause after about a week without activity, which silently breaks the
// contact and visit forms. This calls a no-op database function
// (public.keep_alive) so the project always has recent activity.

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // When CRON_SECRET is set, Vercel Cron sends it as a bearer token.
  const cronSecret = process.env.CRON_SECRET;
  if (cronSecret && req.headers.authorization !== `Bearer ${cronSecret}`) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) {
    console.error('Keep-alive is missing Supabase configuration.');
    return res.status(500).json({ error: 'Not configured' });
  }

  const response = await fetch(`${url}/rest/v1/rpc/keep_alive`, {
    method: 'POST',
    headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: '{}',
  });

  if (!response.ok) {
    console.error('Supabase keep-alive failed:', response.status, await response.text());
    return res.status(502).json({ error: 'Supabase unreachable' });
  }

  return res.status(200).json({ ok: true, at: await response.json() });
}
