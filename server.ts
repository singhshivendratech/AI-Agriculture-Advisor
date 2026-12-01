import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import type { AdvisoryResponse, FarmInput, Language } from './src/types/agriculture.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

const ALLOWED_SEASONS = new Set(['Kharif', 'Rabi', 'Zaid']);
const ALLOWED_SOILS = new Set(['Sandy', 'Clay', 'Loamy', 'Black', 'Not Sure']);
const ALLOWED_UNITS = new Set(['Acres', 'Bigha']);
const ALLOWED_WATER = new Set(['Rainfall', 'Canal', 'Tubewell', 'Drip']);
const ALLOWED_LANGS = new Set(['en', 'hi']);

const MANDATORY_DISCLAIMER_EN =
  'Confirm with your local Krishi Vigyan Kendra or agriculture officer before applying chemicals or major changes.';
const MANDATORY_DISCLAIMER_HI =
  'रसायनों का उपयोग करने या कोई बड़ा बदलाव करने से पहले अपने नजदीकी कृषि विज्ञान केंद्र (KVK) या कृषि अधिकारी से पुष्टि अवश्य करें।';

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    throw new Error('MISSING_API_KEY');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function cleanText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function validateFarmInput(body: unknown): { ok: true; data: FarmInput } | { ok: false; error: string } {
  if (!body || typeof body !== 'object') {
    return { ok: false, error: 'Invalid request payload.' };
  }

  const raw = body as Record<string, unknown>;
  const language: Language = ALLOWED_LANGS.has(String(raw.language))
    ? (String(raw.language) as Language)
    : 'en';

  const stateRegion = cleanText(raw.stateRegion, 100);
  const season = cleanText(raw.season, 20);
  const soilType = cleanText(raw.soilType, 20);
  const crop = cleanText(raw.crop, 100);
  const suggestCrop = Boolean(raw.suggestCrop);
  const landSize = cleanText(raw.landSize, 30);
  const landUnit = cleanText(raw.landUnit, 20);
  const waterSource = cleanText(raw.waterSource, 20);
  const problemOrQuestion = cleanText(raw.problemOrQuestion, 600);
  const followUpAnswer = cleanText(raw.followUpAnswer, 300);
  const previousFollowUpQuestion = cleanText(raw.previousFollowUpQuestion, 300);

  if (!ALLOWED_SEASONS.has(season)) {
    return { ok: false, error: 'Please choose a valid season (Kharif, Rabi, or Zaid).' };
  }
  if (!ALLOWED_SOILS.has(soilType)) {
    return { ok: false, error: 'Please choose a valid soil type.' };
  }
  if (!ALLOWED_UNITS.has(landUnit)) {
    return { ok: false, error: 'Please choose Acres or Bigha for land size.' };
  }
  if (!ALLOWED_WATER.has(waterSource)) {
    return { ok: false, error: 'Please choose a valid water source.' };
  }

  if (landSize) {
    const parsedNum = Number(landSize);
    if (!Number.isFinite(parsedNum) || parsedNum <= 0 || parsedNum > 100000) {
      return { ok: false, error: 'Land size must be a positive number.' };
    }
  }

  if (!crop && !suggestCrop && !problemOrQuestion) {
    return {
      ok: false,
      error:
        language === 'hi'
          ? 'कृपया फसल का नाम लिखें, "फसल सुझाएं" चुनें, या अपना प्रश्न लिखें।'
          : 'Please enter a crop, choose "Suggest crops for me", or write your farming question.',
    };
  }

  return {
    ok: true,
    data: {
      stateRegion,
      season: season as FarmInput['season'],
      soilType: soilType as FarmInput['soilType'],
      crop,
      suggestCrop,
      landSize,
      landUnit: landUnit as FarmInput['landUnit'],
      waterSource: waterSource as FarmInput['waterSource'],
      problemOrQuestion,
      language,
      followUpAnswer: followUpAnswer || undefined,
      previousFollowUpQuestion: previousFollowUpQuestion || undefined,
    },
  };
}

function buildSystemInstruction(language: Language): string {
  const targetLang =
    language === 'hi'
      ? 'Hindi (simple, everyday spoken Hindi in Devanagari script, respectful and easy for a farmer to understand)'
      : 'English (simple, warm, practical everyday English suitable for Indian farmers)';

  const mandatoryNote = language === 'hi' ? MANDATORY_DISCLAIMER_HI : MANDATORY_DISCLAIMER_EN;

  return `You are an experienced, helpful Indian agriculture extension advisor helping small and medium farmers.

LANGUAGE REQUIREMENT:
- Write EVERY single text value in the JSON response in ${targetLang}.
- Avoid heavy scientific jargon. Use short, clear sentences and practical steps.

STRICT SAFETY & ADVISORY RULES:
1. Give general, practical guidance only — never claim certainty where field inspection is needed.
2. NEVER provide exact chemical, pesticide, insecticide, herbicide, or fungicide dosages (no ml/litre, grams/acre, or spray concentrations). Instead, explain cultural/preventive practices, organic/neem-based precautions in general terms, and advise consulting a Krishi Vigyan Kendra (KVK) or local agriculture officer for approved products and exact dosage.
3. MISSING INFORMATION RULE:
   - Check if critical information is missing or too vague to give tailored advice (for example: State/Region is empty, Land Size is empty, Soil Type is "Not Sure", OR the farmer mentions a broad symptom like "yellow leaves" without saying how old the crop is or how often they watered).
   - If critical information is missing AND no follow-up answer has been given yet, set "needsFollowUp": true and write ONE short, simple, polite question in "followUpQuestion" instead of guessing specifics. Still provide safe, general baseline guidance in the 5 sections while clearly avoiding guesses on the missing detail.
   - If enough details are provided (or the farmer already answered the follow-up question), set "needsFollowUp": false and "followUpQuestion": "".
4. Always end with the exact mandatory disclaimer in the "disclaimer" field:
   "${mandatoryNote}"

OUTPUT STRUCTURE:
- Return clean JSON matching the schema with:
  1. cropGuidance: If the user selected "suggest crops for me", recommend 2-3 practical crops suited to their season, water, and region with simple reasons; otherwise provide practical crop care tips for their chosen crop and problem.
  2. irrigationAdvice: Practical watering frequency, approximate moisture level/depth in simple terms (e.g., light irrigation, avoid waterlogging), and 2-3 water-saving tips tailored to their water source.
  3. soilAndFertilizer: Soil health note, 2-3 organic options (compost, FYM/gobar khad, green manure, vermicompost, Jeevamrit/biofertilizers), and general balanced nutrient advice (no dangerous chemical prescriptions).
  4. pestAndDisease: Common risks for this crop/season/problem, practical prevention steps (clean field, resistant seed, sticky traps, neem oil awareness without chemical dosages), and a clear safety note.
  5. nextStepsChecklist: 4 to 6 short, concrete action steps the farmer can follow over the next 1-2 weeks.`;
}

function buildUserPrompt(input: FarmInput): string {
  const lines = [
    `Farmer Profile:`,
    `- State / Region: ${input.stateRegion || 'Not provided (missing)'}`,
    `- Season: ${input.season}`,
    `- Soil Type: ${input.soilType}`,
    `- Crop: ${input.suggestCrop ? 'Please suggest suitable crops for me' : input.crop || 'Not provided (missing)'}`,
    `- Land Size: ${input.landSize ? `${input.landSize} ${input.landUnit}` : 'Not provided (missing)'}`,
    `- Water Source: ${input.waterSource}`,
    `- Farmer's Problem / Question: ${input.problemOrQuestion || 'None specified'}`,
  ];

  if (input.previousFollowUpQuestion && input.followUpAnswer) {
    lines.push(
      `- Previous Follow-up Question Asked: ${input.previousFollowUpQuestion}`,
      `- Farmer's Follow-up Answer: ${input.followUpAnswer}`
    );
  }

  return lines.join('\n');
}

function stripJsonFences(text: string): string {
  const trimmed = text.trim();
  if (trimmed.startsWith('```')) {
    return trimmed.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '').trim();
  }
  return trimmed;
}

async function createServer() {
  const app = express();
  app.use(express.json({ limit: '100kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/advise', async (req, res) => {
    const validation = validateFarmInput(req.body);
    if (!validation.ok) {
      res.status(400).json({ error: validation.error });
      return;
    }

    const input = validation.data;

    try {
      const ai = getAiClient();

      const requestConfig = {
        systemInstruction: buildSystemInstruction(input.language),
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            needsFollowUp: { type: Type.BOOLEAN },
            followUpQuestion: { type: Type.STRING },
            summaryLine: { type: Type.STRING },
            cropGuidance: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                points: { type: Type.ARRAY, items: { type: Type.STRING } },
              },
              required: ['title', 'points'],
            },
            irrigationAdvice: {
              type: Type.OBJECT,
              properties: {
                frequency: { type: Type.STRING },
                amount: { type: Type.STRING },
                waterSavingTips: { type: Type.ARRAY, items: { type: Type.STRING } },
              },
              required: ['frequency', 'amount', 'waterSavingTips'],
            },
            soilAndFertilizer: {
              type: Type.OBJECT,
              properties: {
                soilNote: { type: Type.STRING },
                organicOptions: { type: Type.ARRAY, items: { type: Type.STRING } },
                generalNutrientTips: { type: Type.ARRAY, items: { type: Type.STRING } },
              },
              required: ['soilNote', 'organicOptions', 'generalNutrientTips'],
            },
            pestAndDisease: {
              type: Type.OBJECT,
              properties: {
                commonRisks: { type: Type.ARRAY, items: { type: Type.STRING } },
                preventionSteps: { type: Type.ARRAY, items: { type: Type.STRING } },
                safetyNote: { type: Type.STRING },
              },
              required: ['commonRisks', 'preventionSteps', 'safetyNote'],
            },
            nextStepsChecklist: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            disclaimer: { type: Type.STRING },
          },
          required: [
            'needsFollowUp',
            'followUpQuestion',
            'summaryLine',
            'cropGuidance',
            'irrigationAdvice',
            'soilAndFertilizer',
            'pestAndDisease',
            'nextStepsChecklist',
            'disclaimer',
          ],
        },
      };

      const userPrompt = buildUserPrompt(input);
      let response;
      try {
        response = await ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: userPrompt,
          config: {
            ...requestConfig,
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          },
        });
      } catch (primaryErr: unknown) {
        const primaryStatus =
          typeof (primaryErr as { status?: unknown })?.status === 'number'
            ? (primaryErr as { status: number }).status
            : 500;
        if (primaryStatus === 500 || primaryStatus === 503 || primaryStatus === 429) {
          console.warn(`Primary model returned ${primaryStatus}, retrying with gemini-3.1-flash-lite`);
          await new Promise((r) => setTimeout(r, 600));
          response = await ai.models.generateContent({
            model: 'gemini-3.1-flash-lite',
            contents: userPrompt,
            config: requestConfig,
          });
        } else {
          throw primaryErr;
        }
      }

      const rawText = stripJsonFences(response.text ?? '');
      if (!rawText) {
        throw new Error('EMPTY_MODEL_RESPONSE');
      }

      const parsed = JSON.parse(rawText) as AdvisoryResponse;
      parsed.followUpQuestion =
        typeof parsed.followUpQuestion === 'string' && parsed.followUpQuestion.trim()
          ? parsed.followUpQuestion.trim()
          : null;
      parsed.disclaimer =
        input.language === 'hi' ? MANDATORY_DISCLAIMER_HI : MANDATORY_DISCLAIMER_EN;

      res.json(parsed);
    } catch (err: unknown) {
      const status = typeof (err as { status?: unknown })?.status === 'number'
        ? (err as { status: number }).status
        : 500;
      const message = err instanceof Error ? err.message : String(err);
      console.error(`Error generating advisory (status=${status}):`, message);

      if (message === 'MISSING_API_KEY') {
        res.status(503).json({
          error:
            input.language === 'hi'
              ? 'AI सेवा की कुंजी (GEMINI_API_KEY) सेट नहीं है। कृपया Settings > Secrets में जाकर अपनी कुंजी जोड़ें।'
              : 'GEMINI_API_KEY is not configured yet. Please add your Gemini API key in Settings > Secrets.',
        });
        return;
      }

      if (status === 429 || message.includes('429') || message.includes('RESOURCE_EXHAUSTED')) {
        res.status(429).json({
          error:
            input.language === 'hi'
              ? 'अभी बहुत अधिक अनुरोध आ रहे हैं। कृपया कुछ सेकंड रुककर दोबारा प्रयास करें।'
              : 'Too many requests right now. Please wait a few seconds and try again.',
        });
        return;
      }

      if (
        status === 403 ||
        message.includes('403') ||
        message.includes('PERMISSION_DENIED') ||
        message.includes('API_KEY_INVALID') ||
        message.includes('API key not valid')
      ) {
        res.status(403).json({
          error:
            input.language === 'hi'
              ? 'AI सेवा कुंजी अमान्य है या अनुमति नहीं है। कृपया Settings > Secrets में GEMINI_API_KEY जांचें।'
              : 'The AI API key could not be verified. Please check GEMINI_API_KEY in Settings > Secrets.',
        });
        return;
      }

      if (status === 404 || message.includes('NOT_FOUND')) {
        res.status(502).json({
          error:
            input.language === 'hi'
              ? 'AI मॉडल अभी उपलब्ध नहीं है। कृपया कुछ समय बाद प्रयास करें।'
              : 'The AI model could not be reached right now. Please try again shortly.',
        });
        return;
      }

      res.status(500).json({
        error:
          input.language === 'hi'
            ? `सलाह तैयार करने में समस्या आई (${status}): कृपया दोबारा प्रयास करें।`
            : `Something went wrong while generating your farming advice (${status}). Please try again.`,
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AI Agriculture Advisor server running on http://0.0.0.0:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
