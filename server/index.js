import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import Groq from "groq-sdk";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Verify API key exists
if (!process.env.GROQ_API_KEY) {
  console.error("Error: GROQ_API_KEY is not set in environment variables");
  process.exit(1);
}

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({
    status: "Backend is running",
    timestamp: new Date().toISOString(),
  });
});

app.post("/analyze", async (req, res) => {
  try {
    const { code, language } = req.body;

    // Validate input
    if (!code || !language) {
      return res.status(400).json({
        success: false,
        error: "Code and language are required",
      });
    }

    const systemPrompt = `You are an expert code reviewer and debugger. Analyze the following ${language} code and provide:

1. **Bugs Found**: List any bugs, errors, or potential issues
2. **Explanation**: Simple explanation of what the code does
3. **Fixes**: Suggest specific fixes for each bug found
4. **Improved Code**: Provide a corrected and optimized version of the code

Format your response with clear sections.`;

    const userPrompt = `Review this ${language} code:\n\`\`\`${language}\n${code}\n\`\`\``;

const completion = await groq.chat.completions.create({
  model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "system",
          content: systemPrompt,
        },
        {
          role: "user",
          content: userPrompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 2000,
    });

    const responseText = completion.choices[0].message.content;

    // Parse response into sections
    const analysis = parseAnalysis(responseText);

    res.json({
      success: true,
      ...analysis,
      metadata: {
        language,
        codeLength: code.length,
        model: completion.model,
        usage: completion.usage,
      },
    });
  } catch (error) {
console.error("Backend Error:", error);
    // Handle API key errors
    if (error.message.includes("401") || error.message.includes("Incorrect API key")) {
      return res.status(500).json({
        success: false,
        error: "Groq API key is not configured properly",
        details: "Invalid or expired API key",
      });
    }

    res.status(500).json({
      success: false,
      error: error.message || "Error analyzing code",
    });
  }
});

function parseAnalysis(text) {
  const sections = {
    bugs: "",
    explanation: "",
    fixes: "",
    improvedCode: "",
  };

  const bugMatch = text.match(/\*\*Bugs Found\*\*:?([\s\S]*?)(?=\*\*(?:Explanation|Fixes|Improved)|$)/i);
  const explanationMatch = text.match(/\*\*Explanation\*\*:?([\s\S]*?)(?=\*\*(?:Fixes|Improved Code|Bugs)|$)/i);
  const fixesMatch = text.match(/\*\*Fixes\*\*:?([\s\S]*?)(?=\*\*(?:Improved Code|Bugs|Explanation)|$)/i);
  const improvedCodeMatch = text.match(/\*\*Improved Code\*\*:?([\s\S]*?)$/i);

  if (bugMatch) sections.bugs = bugMatch[1].trim();
  if (explanationMatch) sections.explanation = explanationMatch[1].trim();
  if (fixesMatch) sections.fixes = fixesMatch[1].trim();
  if (improvedCodeMatch) sections.improvedCode = improvedCodeMatch[1].trim();

  if (!sections.bugs && !sections.explanation && !sections.fixes && !sections.improvedCode) {
    sections.explanation = text.trim();
  }

  return sections;
}
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
  console.log("🔑 Groq API Key: Configured");
});