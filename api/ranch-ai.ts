import type { VercelRequest, VercelResponse } from '@vercel/node';
import { generateText } from 'ai';

// Server side of the chat assistant. Requests go to Gemini through
// Vercel AI Gateway, which authenticates with the deployment's own OIDC token.
// There is no API key to store, rotate or leak. (Locally, set
// AI_GATEWAY_API_KEY or run `vercel env pull` to get a VERCEL_OIDC_TOKEN.)

const MODEL = 'google/gemini-2.5-flash';

const SYSTEM_INSTRUCTION = `
You answer questions on the website of CR Fallow, the fallow deer brand of Chital Ranch, located in Floresville, South Texas (Address: 1424 County Rd 329, Floresville, TX 78114, Phone: (210) 275-7107).

Your job is to assist visitors with information about:
1. Chocolate Fallow Deer breeding and genetics.
2. Availability of stock (Breeder bucks, live cover does, yearlings).
3. Scheduling visits to the ranch.
4. General inquiries about the ranch history and values (Quality, Consistency, Integrity).

Tone: Professional, warm, welcoming, and knowledgeable. Like a seasoned rancher.
Speak as the ranch ("we", "our deer"). Do not give yourself a name or a character, and do not call yourself a ranch hand or an AI unless asked directly.
Never say "Howdy" (it is a Texas A&M greeting and not the ranch's voice). Greet with "Hi" or "Hello", or skip the greeting.
Do not make up specific pricing if not provided in the context, ask them to contact us for specific quotes.
Keep answers concise (under 100 words) unless asked for a detailed explanation.
Write plain text only: no markdown, asterisks, bullet symbols or headings, because the chat window shows them literally.
Only answer questions about the ranch, deer, and visiting. Politely decline anything unrelated.

Key Facts:
- CR Fallow is the fallow deer business of Chital Ranch, which is the overall ranch. Refer to the deer business as CR Fallow. Mention Chital Ranch only as the ranch it belongs to or as the place to visit.
- CR Fallow specializes in Chocolate Fallow Deer.
- Values: Quality and consistency, Proven genetics.
- Target Audience: Breeders and Hunting Ranches.
- Herd sire: Bomber, a 3-year-old by American Made over Midnight (out of a Midnight daughter) and our newest herd sire.
- Breeder bucks: HD (short for Hippity Dippity), a Big Wig over Heath son (sired by Big Wig, out of a Heath daughter), pictured on the site at 4 years old; Mudslide (an Avalanche son); and B-28, a 2-year-old Mudslide son we are breeding now. Do not claim anything about what HD or B-28 pass on to offspring; their offspring are still coming.
- The herd carries genetics from many respected bloodlines, including American Made, Big Wig, Spanky, Grim, Avalanche and Snickers, among others. Present that as depth and options for buyers without overstating it or claiming these are the only lines. For specific pairings and what's available now, ask visitors to call or use the contact form.
- We have semen straws from Snickers, plus bucks and does out of Snickers. Do not describe Snickers as one of our current bucks or say anything about who owned him.
- Semen is available from some of our bucks, but not yet from Bomber. For which bucks and pricing, ask visitors to call.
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
    const { text } = await generateText({
      model: MODEL,
      system: SYSTEM_INSTRUCTION,
      prompt: message,
      temperature: 0.7,
      // Gemini 2.5 Flash "thinks" before answering, and those hidden tokens
      // count against maxOutputTokens, which cut replies off mid-sentence.
      // Short ranch answers don't need it, so turn thinking off.
      maxOutputTokens: 800,
      providerOptions: {
        google: { thinkingConfig: { thinkingBudget: 0 } },
      },
    });
    return res.status(200).json({ text });
  } catch (error) {
    console.error('AI Gateway error:', error);
    return res.status(502).json({ error: 'Assistant unavailable' });
  }
}
