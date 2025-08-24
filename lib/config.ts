export const CHATGPT_CONFIG = {
  // Replace with your actual OpenAI API key
  API_KEY: process.env.OPENAI_API_KEY || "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",
  MODEL: "gpt-4",
  MAX_TOKENS: 1500,
  TEMPERATURE: 0.7,
  PROMPT_TEMPLATE: `You are an expert repair technician. Analyze the following problem and provide a detailed solution.

Problem data:
- Problem description: {description}
- Device category: {category}
- Number of photos: {photoCount}
- Additional information: {additionalInfo}

Please provide diagnosis and step-by-step solution in English.`,

  RESPONSE_FORMAT: {
    type: "json_object",
    schema: {
      type: "object",
      properties: {
        diagnosis: {
          type: "object",
          properties: {
            summary: { type: "string", description: "Brief problem description in English" },
            confidence: { type: "number", description: "Confidence level from 0 to 100" },
            estimatedTime: { type: "string", description: "Estimated repair time in English" },
            difficulty: {
              type: "string",
              description: "Difficulty level: Beginner, Intermediate, Advanced in English",
            },
          },
          required: ["summary", "confidence", "estimatedTime", "difficulty"],
        },
        steps: {
          type: "array",
          items: {
            type: "object",
            properties: {
              title: { type: "string", description: "Step title in English" },
              description: { type: "string", description: "Detailed step description in English" },
              warning: { type: "string", description: "Safety warnings in English (if any)" },
              mediaType: { type: "string", description: "Media type: photo, video, diagram" },
            },
            required: ["title", "description"],
          },
        },
        tools: {
          type: "array",
          items: {
            type: "object",
            properties: {
              name: { type: "string", description: "Tool name in English" },
              required: { type: "boolean", description: "Required tool" },
            },
            required: ["name", "required"],
          },
        },
        parts: {
          type: "array",
          items: {
            type: "object",
            properties: {
              name: { type: "string", description: "Part name in English" },
              partNumber: { type: "string", description: "Part number (if known)" },
              estimatedPrice: { type: "string", description: "Estimated price in English" },
            },
            required: ["name"],
          },
        },
      },
      required: ["diagnosis", "steps", "tools", "parts"],
    },
  },
}
