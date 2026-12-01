// Client side of the "Ranger" chat assistant. The Gemini call happens in
// api/ranch-ai.ts so the API key stays on the server.

const FALLBACK =
  "I'm currently having trouble connecting to the ranch headquarters. Please try again later or call us directly at (210) 275-7107.";

export const generateRanchResponse = async (userMessage: string): Promise<string> => {
  try {
    const response = await fetch('/api/ranch-ai', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: userMessage.slice(0, 1000) }),
    });

    if (response.status === 429) {
      return "Whoa there, that's a lot of questions at once. Give me a minute, or call us at (210) 275-7107.";
    }
    if (!response.ok) {
      throw new Error(`Ranger request failed with ${response.status}`);
    }

    const { text } = (await response.json()) as { text?: string };
    return text || "I'm sorry, I couldn't quite catch that. Please try asking again.";
  } catch (error) {
    console.error('Ranger error:', error);
    return FALLBACK;
  }
};
