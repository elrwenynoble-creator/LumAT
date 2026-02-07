
import { GoogleGenAI, Type } from "@google/genai";
import { CourseFormData, CourseStructure } from '../types';

// Declare the process variable to satisfy TypeScript
declare const process: {
  env: {
    API_KEY: string;
  }
};

/**
 * Generates a structured course outline based on the provided form data.
 * Implements strict context injection rules for Region, Difficulty, and Duration.
 */
export const generateCourseStructure = async (formData: CourseFormData): Promise<CourseStructure> => {
  if (!process.env.API_KEY) {
    console.error("API_KEY is missing from process.env");
    throw new Error("System Configuration Error: API Key not found. Please contact support.");
  }

  // Initialize the Gemini API client.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const {
    topic,
    jobTitle,
    industry,
    websiteUrl,
    objective,
    difficulty,
    duration,
    language,
    region
  } = formData;

  // 1. Duration Math
  let totalLessons = 0;
  switch (duration) {
    case '30 min': totalLessons = 15; break;
    case '60 min': totalLessons = 30; break;
    case '120 min': totalLessons = 60; break;
    default: totalLessons = 15;
  }

  // 2. Region Logic
  let regionContext = "";
  switch (region) {
    case 'KSA':
      regionContext = "Force the use of Saudi compliance Laws in the defined industry, Vision 2030 references, SAR currency, and local cultural nuances.";
      break;
    case 'Bahrain':
      regionContext = "Force the use of Bahraini compliance Laws according to the defined industry, Tamkeen references, BHD currency, and local market examples.";
      break;
    case 'Global':
      regionContext = "Use international standards (ISO, PMP) and USD currency.";
      break;
  }

  // 3. Difficulty Level Logic
  let difficultyContext = "";
  switch (difficulty) {
    case 'Beginner':
      difficultyContext = "The content MUST focus on 'What is X?', definitions, theories, and raising awareness. Use simple terminology.";
      break;
    case 'Expert':
      difficultyContext = "The content MUST focus on 'How to apply X?', technical frameworks, operational workflows, and best practices in a real work environment. Assume prior knowledge.";
      break;
    case 'Advanced':
      difficultyContext = "The content MUST focus on 'How to lead X?', strategic decision-making, empowering others, and high-level planning. The tone should be for leaders/directors.";
      break;
  }

  // 4. Construct the Prompt
  const prompt = `
    Create a detailed course structure for the following request:
    
    **Core Information:**
    - Topic: ${topic}
    - Target Job Title: ${jobTitle}
    - Industry: ${industry}
    - Company Website: ${websiteUrl}
    - General Objective: ${objective}
    
    **Contextual Rules (Strict Adherence Required):**
    1. **Region (${region}):** ${regionContext}
    2. **Difficulty (${difficulty}):** ${difficultyContext}
    3. **Company Context:** Use the Company Website URL and Industry to inject specific branding, product names, or values into the examples. The Job Title (${jobTitle}) must dictate the perspective.
    4. **Duration Constraint:** You MUST generate exactly ${totalLessons} lessons in total across all modules.
    5. **Language:** Generate the content in ${language}.
    
    **Output Format:**
    Return a JSON object with the course structure.
  `;

  // 5. Define JSON Schema
  const schema = {
    type: Type.OBJECT,
    properties: {
      course_title: { type: Type.STRING },
      modules: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            module_title: { type: Type.STRING },
            lessons: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  lesson_title: { type: Type.STRING },
                  type: { type: Type.STRING, enum: ['Video', 'Podcast', 'Interactive Article'] },
                  duration_approx: { type: Type.STRING },
                },
                required: ['lesson_title', 'type', 'duration_approx']
              },
            },
          },
          required: ['module_title', 'lessons']
        },
      },
    },
    required: ['course_title', 'modules'],
  };

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
        temperature: 0.7,
      },
    });

    if (response.text) {
        return JSON.parse(response.text) as CourseStructure;
    } else {
        throw new Error("No content generated");
    }
  } catch (error) {
    console.error("AI Generation Error:", error);
    throw error;
  }
};
