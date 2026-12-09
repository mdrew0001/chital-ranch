import React, { useState } from 'react';

// Catches common email-domain typos ("gmial.com", "yahoo.con") so the forms
// can offer a "Did you mean ...?" hint. It only suggests; it never blocks.

const PROVIDERS = [
  'gmail.com',
  'yahoo.com',
  'hotmail.com',
  'outlook.com',
  'icloud.com',
  'aol.com',
  'live.com',
  'msn.com',
  'ymail.com',
  'protonmail.com',
  'comcast.net',
  'sbcglobal.net',
  'verizon.net',
  'att.net',
  'charter.net',
  'cox.net',
  'me.com',
];

// Misspelled top-level domains and what they almost certainly meant.
const TLD_FIXES: Record<string, string> = {
  con: 'com', cmo: 'com', ocm: 'com', cpm: 'com', vom: 'com', xom: 'com',
  comm: 'com', coom: 'com', cim: 'com', cm: 'com', om: 'com', c: 'com', co: 'com',
  nte: 'net', ner: 'net', bet: 'net', nett: 'net',
  ogr: 'org', orh: 'org',
};

// Optimal string alignment distance: Levenshtein plus adjacent transpositions,
// so "hotmial" is one edit from "hotmail".
function editDistance(a: string, b: string): number {
  const d: number[][] = Array.from({ length: a.length + 1 }, (_, i) =>
    Array.from({ length: b.length + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)),
  );
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      }
    }
  }
  return d[a.length][b.length];
}

// Real domains that sit one or two letters from a provider above.
const LOOKALIKES = ['mail.com', 'email.com', 'gmx.com', 'gmx.net', 'mac.com', 'hotmail.co.uk', 'yahoo.co.uk'];

function closestProvider(domain: string): string | null {
  if (PROVIDERS.includes(domain) || LOOKALIKES.includes(domain)) return null;
  const hasDot = domain.includes('.');
  const name = hasDot ? domain.slice(0, domain.lastIndexOf('.')) : domain;
  const tld = hasDot ? domain.slice(domain.lastIndexOf('.') + 1) : '';
  // A provider name with an unrecognized ending ("yahoo.fr", "outlook.de")
  // is most likely a real country domain, so leave it alone.
  if (hasDot && !TLD_FIXES[tld] && !PROVIDERS.some(p => p.endsWith(`.${tld}`))) return null;
  let best: string | null = null;
  let bestScore = Infinity;
  for (const provider of PROVIDERS) {
    const providerName = provider.slice(0, provider.lastIndexOf('.'));
    // Short names (aol, att, msn, me) are too easy to confuse with real
    // domains, so only fix them when the name itself is spelled right.
    const maxEdits = providerName.length <= 3 ? 0 : 2;
    const score = Math.min(
      editDistance(name, providerName),
      // Missing dot: "gmailcom".
      hasDot ? Infinity : editDistance(domain, provider.replace('.', '')),
    );
    if (score <= maxEdits && score < bestScore) {
      best = provider;
      bestScore = score;
    }
  }
  return best;
}

export function suggestEmail(raw: string): string | null {
  const email = raw.trim();
  const at = email.lastIndexOf('@');
  if (at < 1 || at === email.length - 1) return null;
  const local = email.slice(0, at);
  const domain = email.slice(at + 1).toLowerCase();

  let fixed = domain;
  const provider = closestProvider(domain);
  if (provider) {
    fixed = provider;
  } else if (domain.includes('.')) {
    const dot = domain.lastIndexOf('.');
    const tld = domain.slice(dot + 1);
    // ".co" is a real TLD; only treat it as a typo on a known provider,
    // which closestProvider has already handled.
    if (tld !== 'co' && TLD_FIXES[tld]) fixed = `${domain.slice(0, dot)}.${TLD_FIXES[tld]}`;
  }

  return fixed === domain ? null : `${local}@${fixed}`;
}

// Checks the address when the field loses focus and hides the hint as soon
// as the visitor edits it again.
export function useEmailSuggestion(email: string) {
  const [checked, setChecked] = useState<string | null>(null);
  const suggestion = checked !== null && checked === email ? suggestEmail(email) : null;
  return { suggestion, onBlur: () => setChecked(email) };
}

interface EmailSuggestionProps {
  suggestion: string | null;
  onAccept: (email: string) => void;
  tone: 'light' | 'dark';
}

export const EmailSuggestion: React.FC<EmailSuggestionProps> = ({ suggestion, onAccept, tone }) => (
  <p
    aria-live="polite"
    className={`text-sm mt-1 ${tone === 'dark' ? 'text-slate-300' : 'text-slate-600'} ${suggestion ? '' : 'sr-only'}`}
  >
    {suggestion && (
      <>
        Did you mean{' '}
        <button
          type="button"
          onClick={() => onAccept(suggestion)}
          className="font-bold text-ranch-gold underline underline-offset-2 hover:text-amber-500 break-all"
        >
          {suggestion}
        </button>
        ?
      </>
    )}
  </p>
);
