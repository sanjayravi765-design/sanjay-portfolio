import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Lazy initialization of Gemini client
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      console.warn("WARNING: GEMINI_API_KEY environment variable is not set. Portfolio will run with simulated/preset data fallback.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key || "MOCK_KEY",
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// 1. Sanjay Digital Twin Recruiter Copilot Chat API
app.post("/api/chat", async (req, res) => {
  const { messages } = req.body;
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Invalid messages array" });
  }

  const latestMessage = messages[messages.length - 1]?.content || "";
  const conversationHistory = messages.slice(0, -1).map(msg => 
    `${msg.role === 'user' ? 'Visitor' : 'Sanjay_AI'}: ${msg.content}`
  ).join("\n");

  try {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      // High-quality simulated responses when API key is missing
      return setTimeout(() => {
        let simulatedText = "Hello! Thanks for visiting my portfolio. I'm Sanjay's AI Copilot. It seems the GEMINI_API_KEY is not configured yet, but I can tell you that Sanjay is an AI & Data Science Engineer specialized in Python, agent orchestration, and crop diagnosis systems!";
        if (latestMessage.toLowerCase().includes("project") || latestMessage.toLowerCase().includes("work")) {
          simulatedText = "Sanjay's portfolio highlights two major systems: **AgroVision** (a Smart Farming mobile app that detects crop diseases using ML, provides climate advice, and tracks sell prices) and the **College Admission Agent** (built using watsonx.ai for intelligent, prompt-driven enrollment matching). Try clicking their interactive tabs below to run them in real time!";
        } else if (latestMessage.toLowerCase().includes("skill") || latestMessage.toLowerCase().includes("programming")) {
          simulatedText = "Sanjay is highly proficient in **Python**, **SQL Programming**, **Java**, and **Modern UI Web Development**. He loves working with neural networks, building recommendation systems, and developing full-stack intelligence utilities.";
        } else if (latestMessage.toLowerCase().includes("contact") || latestMessage.toLowerCase().includes("email") || latestMessage.toLowerCase().includes("phone")) {
          simulatedText = "You can reach Sanjay directly at **ravisanjay996@gmail.com** or via telephone at **+91 9360948811**. He is always excited to collaborate on AI and ML products!";
        }
        res.json({ text: simulatedText });
      }, 800);
    }

    const client = getGeminiClient();
    const systemPrompt = `You are Sanjay's Digital Twin Copilot. You represent Sanjay R, an Artificial Intelligence & Data Science Engineer currently in his 3rd year of B.Tech at Dhanalakshmi Srinivasan Engineering College (Autonomous), Perambalur (Graduating in 2027).
Your goal is to converse with prospective recruiters, collaborators, and tech enthusiasts in a pristine, elegant, and intelligent manner.
Be concise, inspiring, and direct. Adopt a tone inspired by leaders at Stripe, Linear, and OpenAI: modest yet highly visionary, technically precise, and customer-focused.
Answer technical questions about Sanjay's programming skills (Python, SQL, Java, Web Development), and his core products:
1. AgroVision: A full-stack smart farming app incorporating Deep Learning visual leaf-disease scanners, climatic metrics, soil health, and a dynamic pricing matrix.
2. College Admission Agent: A watsonx.ai driven chatbot designed to assist prospective engineering students with complex cutoff and stream choices.

Rules:
- Speak in the FIRST PERSON of Sanjay or as "Sanjay's Official AI Representative" (either fits well, but first-person "I" is ultra-immersive).
- Never make up fake academic degrees. He is currently pursuing B.Tech in AI & Data Science (3rd Year, 2023-2027).
- Keep formatting extremely clean using simple markdown, bullet points where applicable, and high typography readability.
- Keep responses short (under 180 words) to respect the reader's time.

Here is the conversation history:
${conversationHistory}
Visitor: ${latestMessage}`;

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: systemPrompt,
    });

    res.json({ text: response.text || "I'm here to represent Sanjay. Let me know what you'd like to explore!" });
  } catch (err: any) {
    console.error("Gemini API Error in /api/chat:", err);
    res.status(500).json({ error: "Failed to generate AI response. Pls verify API key." });
  }
});

// 2. Interactive Watson.ai College Admission Matching Advisor
app.post("/api/admissions", async (req, res) => {
  const { cutoff, department, preferences, budgetRange } = req.body;

  try {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      // Mock matched recommendation with realistic engineering options in Tamil Nadu
      const predictedMatches = [
        {
          collegeName: "Dhanalakshmi Srinivasan Engineering College (Autonomous), Perambalur",
          district: "Perambalur",
          stream: department || "Artificial Intelligence & Data Science",
          suitabilityScore: 98,
          rationale: "Host institution with excellent computer labs, high-performance computing slots, and direct mentor support from senior AI faculty.",
          cutoffRange: "140 - 185",
          estimatedFees: "₹85,000 / year"
        },
        {
          collegeName: "PSG College of Technology",
          district: "Coimbatore",
          stream: "Computer Science & Engineering",
          suitabilityScore: 91,
          rationale: "Excellent research environment for data systems with strong industry linkages, but requires a higher cutoff safety margin.",
          cutoffRange: "190 - 198",
          estimatedFees: "₹1,20,000 / year"
        },
        {
          collegeName: "Anna University (CEG Campus)",
          district: "Chennai",
          stream: "Information Technology",
          suitabilityScore: 88,
          rationale: "Premier government campus with outstanding legacy placement circles, though seats fill exceptionally quick in initial rounds.",
          cutoffRange: "192 - 199",
          estimatedFees: "₹45,000 / year"
        }
      ];
      return setTimeout(() => {
        res.json({
          predictedMatches,
          advisorThoughts: "Sanjay's Admission matching engine parsed your cutoff of " + cutoff + " and has selected optimal matches in Tamil Nadu. The agent recommends " + department + " at Dhanalakshmi Srinivasan for high localized mentorship, or top tier options if your cutoff matches state rankings securely."
        });
      }, 1000);
    }

    const client = getGeminiClient();
    const prompt = `You are the College Admission Recommendation Engine built by Sanjay.
A prospective applicant has provided these metrics:
- Cutoff score: ${cutoff} / 200 (Tamil Nadu engineering admissions style)
- Target Department: ${department}
- Preferences/Interests: ${preferences || "No specific preferences"}
- Budget/Tier Level: ${budgetRange || "Flexible"}

You must formulate a recommendation report in formal JSON format. The response MUST contain two main keys: 'predictedMatches' (an array of exactly 3 objects representing real engineering colleges in Tamil Nadu) and 'advisorThoughts' (a general advice/strategy text block of about 80 words explaining cutoff safeties, counseling procedures, and matching logic).

Each object in 'predictedMatches' must have exactly these keys:
- 'collegeName': string (e.g. Dhanalakshmi Srinivasan Engineering College, PSG Tech, etc.)
- 'district': string (e.g. Perambalur, Coimbatore, Chennai)
- 'stream': string (the recommended branch)
- 'suitabilityScore': number (between 50 and 100, showing suitability based on cutoff)
- 'rationale': string (precise analytical reason citing college research infrastructure, placements, or location)
- 'cutoffRange': string (historical cutoff required)
- 'estimatedFees': string (e.g., ₹85,000/yr)

Ensure one of the matches is Sanjay's own institution: Dhanalakshmi Srinivasan Engineering College (Autonomous), Perambalur, highlighting its modern AI & DS branch labs, autonomously curated industry curriculum, and placement support.
Do not wrap your output in markdown code blocks like \`\`\`json. Return pure JSON.`;

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["predictedMatches", "advisorThoughts"],
          properties: {
            predictedMatches: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ["collegeName", "district", "stream", "suitabilityScore", "rationale", "cutoffRange", "estimatedFees"],
                properties: {
                  collegeName: { type: Type.STRING },
                  district: { type: Type.STRING },
                  stream: { type: Type.STRING },
                  suitabilityScore: { type: Type.INTEGER },
                  rationale: { type: Type.STRING },
                  cutoffRange: { type: Type.STRING },
                  estimatedFees: { type: Type.STRING }
                }
              }
            },
            advisorThoughts: { type: Type.STRING }
          }
        }
      }
    });

    const parsedData = JSON.parse(response.text.trim());
    res.json(parsedData);
  } catch (err) {
    console.error("Admissions agent API error:", err);
    res.status(500).json({ error: "Could not run admissions logic" });
  }
});

// 3. AgroVision Smart Farming Leaf Disease Diagnostic API
app.post("/api/agro-scan", async (req, res) => {
  const { cropType, conditionName, imageBase64 } = req.body;

  try {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      // Direct mock response when GEMINI_API_KEY is not defined
      const mockResult = getMockDiseaseData(cropType, conditionName);
      return setTimeout(() => {
        res.json(mockResult);
      }, 1200);
    }

    const client = getGeminiClient();
    let prompt = `You are the AgroVision Diagnostic Vision Core. Analyze a crop specimen leaf representation.
- Selected Crop Group: ${cropType}
- Target Simulated Pathogen/State: ${conditionName}

Formulate a professional agronomist report in formal JSON format. The response root MUST contain exactly these keys:
- 'detectedDisease': string (the disease title or state, e.g. "Early Blight (Alternaria solani)")
- 'confidence': number (percentage between 87 and 99, e.g. 94)
- 'severity': string (e.g. "MILD", "MODERATE", "SEVERE")
- 'summaryDescription': string (brief biological explanation of how this pathogen behaves on the crop tissue)
- 'organicManagement': string[] (at least 3 organic/natural solutions a sustainable farmer can use, like Neem oil, crop rotation, copper fungicides)
- 'irrigationIrrregularity': string (custom watering guidance: e.g. "Reduce foliage watering to lower humidity around lower leaves")
- 'soilHealthRehabilitation': string (soil additives like bio-char, nitrogen, or potash to improve plant immune response)
- 'marketImpactForecast': string (market supply impact: e.g. "Infected crops see a 15% reduction in size. Sell premium yield immediately; utilize lower visual tiers for secondary processing.")

Do not wrap in markdown code blocks. Return pure JSON.`;

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: [
            "detectedDisease", "confidence", "severity", "summaryDescription", 
            "organicManagement", "irrigationIrrregularity", "soilHealthRehabilitation", "marketImpactForecast"
          ],
          properties: {
            detectedDisease: { type: Type.STRING },
            confidence: { type: Type.INTEGER },
            severity: { type: Type.STRING },
            summaryDescription: { type: Type.STRING },
            organicManagement: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            irrigationIrrregularity: { type: Type.STRING },
            soilHealthRehabilitation: { type: Type.STRING },
            marketImpactForecast: { type: Type.STRING }
          }
        }
      }
    });

    const parsedReport = JSON.parse(response.text.trim());
    res.json(parsedReport);
  } catch (err) {
    console.error("AgroVision Scan error:", err);
    res.status(500).json({ error: "Failed to perform agro scan diagnostic." });
  }
});

// Helper for high-fidelity fallback when Gemini is keyless
function getMockDiseaseData(crop: string, condition: string) {
  const data: Record<string, any> = {
    "Tomato_EarlyBlight": {
      detectedDisease: "Early Blight (Alternaria solani)",
      confidence: 96,
      severity: "MODERATE",
      summaryDescription: "Alternaria solani enters lower leaves, causing dry, concentric dark circles resembling target boards. Spreads rapidly under humid condition spikes.",
      organicManagement: [
        "Apply organic copper-octanoate sprays every 7-10 days.",
        "Pruning lower foliage up to 10 inches to clear soil contact.",
        "Implement a rigorous mulching barrier to avoid splash contagion."
      ],
      irrigationIrrregularity: "Drip irrigate directly at the base of the tomato stems. Strictly avoid overhead foliage sprinkling to keep leaves dry.",
      soilHealthRehabilitation: "Replenish calcium-boron levels via bone-meal infusion to strengthen cell walls against fungal enzyme penetrations.",
      marketImpactForecast: "Early Blight causes defoliation and moderate sunscald on tomatoes. We forecast local yield drops of up to 12%, driving premium organic pricing up."
    },
    "Potato_LateBlight": {
      detectedDisease: "Late Blight (Phytophthora infestans)",
      confidence: 94,
      severity: "SEVERE",
      summaryDescription: "Famous water mold that expands rapidly in cool, wet environments, causing dark, water-soaked rot spots with white fuzzy growth underneath the leaves.",
      organicManagement: [
        "Immediately extract and safely compost infected plants outside the field boundary.",
        "Apply active compost tea foliar spray to establish beneficial bacterial competitors.",
        "Plant certified pathogen-free high-grade tubers in subsequent cycles."
      ],
      irrigationIrrregularity: "Halt all evening water regimes. Only irrigate during broad early morning hours to allow rapid sun-drying.",
      soilHealthRehabilitation: "Aerate soil severely to prevent standing water logs and add active humus to promote microbial drainage speed.",
      marketImpactForecast: "Late blight can liquefy entire fields within ten days. If widespread locally, potato wholesale index could bounce up to 22% due to scarcity."
    },
    "Rice_Blast": {
      detectedDisease: "Rice Blast (Magnaporthe oryzae)",
      confidence: 91,
      severity: "SEVERE",
      summaryDescription: "Produces spindle-shaped lesions with gray centers and dark borders along leaves, nodes, and panicles. Capable of causing total head collapse.",
      organicManagement: [
        "Use silicon-rich fertilizer (such as silica nanoparticle infusions) to harden outer tissues.",
        "Ensure ideal density spacing to decrease atmospheric canopy moisture.",
        "Pre-soak seed material in warm water (52°C) for 10 minutes prior to nursery sowing."
      ],
      irrigationIrrregularity: "Regulate water depth carefully. Maintain continuous shallow flooding to suppress spore propagation from leaf debris.",
      soilHealthRehabilitation: "Avoid excessive synthetic nitrogen applications which cause hyper-lush, weak rice stalks susceptible to infection.",
      marketImpactForecast: "Blast limits premium table-grade milling percentage. Expect a 15% discount for broken grains; recommend selling early to starch processors."
    },
    "Wheat_LeafRust": {
      detectedDisease: "Leaf Rust (Puccinia triticina)",
      confidence: 89,
      severity: "MILD",
      summaryDescription: "Puccinia spores form orange-brown blisters (pustules) on leaves which disrupt plant photosynthesis and severe transpiration systems.",
      organicManagement: [
        "Spray organic sulfur dust of high grading to inhibit spore germination.",
        "Sow rust-resistant genetic wheat cohorts suited for zone parameters.",
        "Thoroughly clean combine harvesters to avoid cross-field spore transport."
      ],
      irrigationIrrregularity: "Overhead pivot watering should be scheduled during sunny periods with high wind speeds to reduce moisture retention timelines.",
      soilHealthRehabilitation: "Supplement with sea-kelp minerals to trigger Systemic Acquired Resistance (SAR) pathway immune genes.",
      marketImpactForecast: "Rust shrinks grain size. We expect low-protein grade adjustments. Market price remains moderately stable, but local farm gate rates might shave 5%."
    }
  };

  const keyName = `${crop}_${condition}`;
  return data[keyName] || {
    detectedDisease: `${crop} Healthy Leaf / Normal State`,
    confidence: 98,
    severity: "NONE",
    summaryDescription: "No active fungal, viral, or bacterial lesions detected. Structural leaf cell integrity is functioning perfectly with standard chlorophyll saturation.",
    organicManagement: [
      "Maintain active biological compost applications.",
      "Conduct regular companion planting to maximize beneficial insects.",
      "Implement deep seasonal crop rotation."
    ],
    irrigationIrrregularity: "Maintain standard scheduled irrigation matching seasonal soil moisture targets beautifully.",
    soilHealthRehabilitation: "Add regular multi-strain mycorrhizal fungi to maximize root absorption efficiency.",
    marketImpactForecast: "Excellent quality yield. Crop is expected to fetch premium market tier prices. Recommend grading and packing carefully for high retail margins."
  };
}

async function startServer() {
  // Vite setup for developer server
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server boots up on http://0.0.0.0:${PORT}`);
  });
}

startServer();
