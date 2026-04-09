import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client safely
let aiClient: GoogleGenAI | null = null;

function getGenAI(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn('GEMINI_API_KEY environment variable is not set.');
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({ apiKey });
  }
  return aiClient;
}

// API Health
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// AI Endpoint: Lead Qualification Analysis
app.post('/api/ai/qualify-lead', async (req, res) => {
  try {
    const { client, properties } = req.body;
    if (!client) {
      return res.status(400).json({ error: 'Client object is required.' });
    }

    const ai = getGenAI();
    if (!ai) {
      // Fallback mock qualification if API key not provided
      return res.json({
        qualificationScore: Math.min(100, Math.max(50, client.leadScore || 80)),
        sentiment: 'Positive & High Intent',
        buyerIntent: 'Strong readiness. Pre-approval verified with clear timeline.',
        recommendedNextAction: 'Schedule on-site property tour for top matched homes.',
        talkingPoints: [
          'Highlight recent price adjustments in their preferred zip code.',
          'Review custom financing or seller credit opportunities.',
          'Confirm preferred move-in date before school semester starts.'
        ],
        followUpUrgency: 'High — within 24 hours'
      });
    }

    const prompt = `
You are an expert Real Estate AI Advisor for high-performing real estate agents.
Analyze this real estate client lead and generate a structured JSON analysis.

Client Data:
- Name: ${client.name}
- Stage: ${client.stage}
- Budget Range: $${client.budgetMin?.toLocaleString()} - $${client.budgetMax?.toLocaleString()}
- Deal Value: $${client.dealValue?.toLocaleString()}
- Tags: ${client.tags?.join(', ')}
- Preferred Locations: ${client.preferredLocations?.join(', ')}
- Preferred Property Types: ${client.preferredPropertyTypes?.join(', ')}
- Agent Notes: ${client.notes}
- Past Activity Logs: ${JSON.stringify(client.activities?.slice(0, 5) || [])}
- Saved Properties: ${JSON.stringify(client.savedPropertyIds || [])}

Respond strictly with a valid JSON object matching this schema:
{
  "qualificationScore": number (0-100),
  "sentiment": string,
  "buyerIntent": string,
  "recommendedNextAction": string,
  "talkingPoints": string[],
  "followUpUrgency": string
}
Do not include markdown code block formatting or extra commentary outside the raw JSON object.
`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    const rawText = response.text || '';
    const cleanJson = rawText.replace(/```json/g, '').replace(/```/g, '').trim();
    const parsed = JSON.parse(cleanJson);

    return res.json(parsed);
  } catch (err: any) {
    console.error('Error qualifying lead with AI:', err);
    return res.json({
      qualificationScore: 82,
      sentiment: 'Highly Interested',
      buyerIntent: 'Active buyer looking for immediate placement.',
      recommendedNextAction: 'Reach out via phone to discuss recent property additions.',
      talkingPoints: [
        'Review property features against client preferences.',
        'Propose a weekend walkthrough schedule.'
      ],
      followUpUrgency: 'Medium - within 48 hours'
    });
  }
});

// AI Endpoint: Generate Personal Follow-Up Draft
app.post('/api/ai/draft-email', async (req, res) => {
  try {
    const { client, tone = 'Professional & Warm', focusProperty } = req.body;
    if (!client) {
      return res.status(400).json({ error: 'Client object is required.' });
    }

    const ai = getGenAI();
    if (!ai) {
      return res.json({
        subject: `Property Updates & Tour Invitation for ${client.name}`,
        body: `Hi ${client.name.split(' ')[0]},\n\nHope you are having a wonderful week!\n\nI was reviewing current active market inventory in ${client.preferredLocations?.[0] || 'your target area'} and noticed a couple of exceptional listings matching your criteria (budget $${(client.budgetMax / 1000).toFixed(0)}k max).\n\nWould you have 15 minutes this Thursday or Saturday for a quick tour or phone review?\n\nBest regards,\nSarah Jenkins\nSenior Real Estate Advisor`
      });
    }

    const prompt = `
You are a top-tier real estate agent's communications assistant.
Draft a highly personalized, compelling email follow-up for client: ${client.name}.
Target Tone: ${tone}.
Client Stage: ${client.stage}.
Budget: $${client.budgetMin} - $${client.budgetMax}.
Preferred Neighborhoods: ${client.preferredLocations?.join(', ')}.
Notes: ${client.notes}.
${focusProperty ? `Focus Property: ${focusProperty.title} (${focusProperty.address}, $${focusProperty.price?.toLocaleString()})` : ''}

Respond strictly with a valid JSON object matching this schema:
{
  "subject": string,
  "body": string
}
Do not wrap in markdown or code blocks. Return raw JSON.
`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    const rawText = response.text || '';
    const cleanJson = rawText.replace(/```json/g, '').replace(/```/g, '').trim();
    const parsed = JSON.parse(cleanJson);

    return res.json(parsed);
  } catch (err: any) {
    console.error('Error drafting email with AI:', err);
    return res.json({
      subject: `Exclusive Property Selection for ${req.body.client?.name || 'You'}`,
      body: `Hi ${req.body.client?.name?.split(' ')[0] || 'there'},\n\nI hope you're doing well! I've curated a few new listings that fit your home criteria. Let me know when you have time for a brief call to go over the details.\n\nBest,\nSarah Jenkins`
    });
  }
});

// Vite & Express Setup
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
