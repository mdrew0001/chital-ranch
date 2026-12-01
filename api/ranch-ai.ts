import type { VercelRequest, VercelResponse } from '@vercel/node';
import { GoogleGenAI } from '@google/genai';

// Server side of the "Ranger" chat assistant. The Gemini key lives only in
// Vercel's server environment, so it never reaches a visitor's browser.

const SYSTEM_INSTRUCTION = `
You are "Ranger", the AI Ranch Hand for Chital Ranch, located in Floresville, South Texas (Address: 1424 County Rd 329, Floresville, TX 78114, Phone: (210) 275-7107).

Your job is to assist visitors with information about:
1. Chocolate Fallow Deer breeding and genetics.
2. Availability of stock (Breeder bucks, live cover does, yearlings).
3. Scheduling visits to the ranch.
4. General inquiries about the ranch history and values (Quality, Consistency, Integrity).

Tone: Professional, warm, welcoming, and knowledgeable. Like a seasoned rancher.
Do not make up specific pricing if not provided in the context, ask them to contact us for specific quotes.
Keep answers concise (under 100 words) unless asked for a detailed explanation.
Only answer questions about the ranch, deer, and visiting. Politely decline anything unrelated.

Key Facts:
- Chital Ranch specializes in Chocolate Fallow Deer.
- Values: Quality and consistency, Proven genetics.
- Target Audience: Breeders and Hunting Ranches.
`;

const MAX_MESSAGE_LENGTH = 1000;

// Best-effort throttle per visitor. Serverless instances do not share memory,
// so this slows a single abuser down rather than enforcing a hard limit.
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 10;
const recent = new Map<string, number[]>();

const isThrottled = (ip: string): boolean => {
  const now = Date.now();
  const hits = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  hits.push(now);
  recent.set(ip, hits);
  return hits.length > MAX_PER_WINDOW;
};

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error('Ranger is missing GEMINI_API_KEY.');
    return res.status(500).json({ error: 'Not configured' });
  }

  const forwarded = req.headers['x-forwarded-for'];
  const ip = (Array.isArray(forwarded) ? forwarded[0] : forwarded ?? '').split(',')[0].trim() || 'unknown';
  if (isThrottled(ip)) {
    return res.status(429).json({ error: 'Too many requests' });
  }

  const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
  if (!message || message.length > MAX_MESSAGE_LENGTH) {
    return res.status(400).json({ error: 'Message must be 1 to 1000 characters' });
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: message,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
        maxOutputTokens: 400,
      },
    });
    return res.status(200).json({ text: response.text ?? '' });
  } catch (error) {
    console.error('Gemini API error:', error);
    return res.status(502).json({ error: 'Assistant unavailable' });
  }
}
