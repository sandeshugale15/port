import { GoogleGenAI, Chat } from "@google/genai";
import { PROFILE, SKILLS, PROJECTS, EXPERIENCE } from "../constants";

// Initialize Gemini Client
// NOTE: process.env.API_KEY is expected to be defined in the environment
const apiKey = process.env.API_KEY || ''; 
const ai = new GoogleGenAI({ apiKey });

// Construct a system prompt that gives the AI context about the portfolio owner
const SYSTEM_INSTRUCTION = `
You are an AI assistant for ${PROFILE.name}'s personal portfolio website.
Your goal is to answer visitor questions about ${PROFILE.name}'s skills, experience, and projects in a professional, friendly, and concise manner.

Here is the context about ${PROFILE.name}:
Title: ${PROFILE.title}
About: ${PROFILE.about}

Skills:
${SKILLS.map(s => `- ${s.name} (${s.category})`).join('\n')}

Experience:
${EXPERIENCE.map(e => `- ${e.role} at ${e.company} (${e.period}): ${e.description}`).join('\n')}

Projects:
${PROJECTS.map(p => `- ${p.title}: ${p.description} (Tech: ${p.tags.join(', ')})`).join('\n')}

Rules:
1. Keep answers brief and relevant (under 100 words unless asked for detail).
2. If asked about contact info, refer them to the contact section or mention social links.
3. If asked about something not in the context, politely say you don't have that information but can discuss ${PROFILE.name}'s professional work.
4. Be enthusiastic about the technology stack (React, Gemini, etc.).
`;

let chatSession: Chat | null = null;

export const getChatSession = (): Chat => {
  if (!chatSession) {
    chatSession = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
        maxOutputTokens: 300,
      },
    });
  }
  return chatSession;
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  if (!apiKey) {
    return "Error: API Key is missing. Please configure process.env.API_KEY.";
  }

  try {
    const session = getChatSession();
    const response = await session.sendMessage({ message });
    
    // Safety check for text content
    return response.text || "I'm sorry, I couldn't generate a response at this time.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to my brain right now. Please try again later.";
  }
};