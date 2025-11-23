import { GoogleGenAI, Type } from "@google/genai";
import { AIPersona } from '../types';

// Initialize the client
// API Key is guaranteed to be in process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const MODEL_NAME = 'gemini-2.5-flash';

/**
 * Polishes user text to sound more engaging or adds Nepali cultural flair.
 */
export const polishPostContent = async (text: string, tone: 'formal' | 'casual' | 'nepali_english'): Promise<string> => {
  try {
    const prompt = `You are a social media assistant for a Nepali audience. 
    Rewrite the following text to be more engaging for a social media post.
    Tone: ${tone}.
    If the tone is 'nepali_english', use a mix of Nepali (Devanagari) and English, or Roman Nepali, making it sound like a local youth from Kathmandu.
    Keep it concise.
    
    Text: "${text}"`;

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
    });

    return response.text || text;
  } catch (error) {
    console.error("Error polishing post:", error);
    return text;
  }
};

/**
 * Generates an insightful comment or cultural context about a post.
 */
export const generateContext = async (postContent: string): Promise<string> => {
  try {
    const prompt = `Provide a short, interesting cultural fact or context related to this post about Nepal. 
    Write the response in Nepali language (Devanagari script).
    Keep it under 30 words.
    
    Post: "${postContent}"`;

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
    });

    return response.text || "नेपाल विविधताले भरिपूर्ण देश हो!";
  } catch (error) {
    console.error("Error generating context:", error);
    return "जानकारी लोड हुन सकेन।";
  }
};

/**
 * Sherpa Chat: A helper for the app users. (Legacy)
 */
export const askSherpaBot = async (history: {role: 'user' | 'model', text: string}[], newMessage: string): Promise<string> => {
  try {
    const chat = ai.chats.create({
      model: MODEL_NAME,
      config: {
        systemInstruction: "तपाईं 'शेर्पा' हुनुहुन्छ, चौतारी नामक नेपाली सोसल मिडिया एपको लागि सहयोगी एआई। तपाईंलाई नेपालको भूगोल, संस्कृति, चाडपर्व (दशैं, तिहार) र खाना (मोमो, दाल भात) को बारेमा सबै कुरा थाहा छ। तपाईं नम्र र मिलनसार हुनुहुन्छ। कृपया नेपाली भाषामै उत्तर दिनुहोस्।",
      },
      history: history.map(h => ({
        role: h.role,
        parts: [{ text: h.text }]
      }))
    });

    const response = await chat.sendMessage({
      message: newMessage
    });

    return response.text || "माफ गर्नुहोला, अहिले हिमालमा नेटवर्कको समस्या छ।";
  } catch (error) {
    console.error("Sherpa error:", error);
    return "नेटवर्क समस्या। कृपया पुनः प्रयास गर्नुहोस्।";
  }
};

/**
 * AI Chat with Personas (Himmu, Sunita Didi, Tech Bhatija)
 */
export const askAIChat = async (persona: AIPersona, history: {role: 'user' | 'model', text: string}[], newMessage: string): Promise<string> => {
    const instructions: Record<AIPersona, string> = {
        himmu: "तपाईं 'हिम्मु' हुनुहुन्छ, चौतारी एपको सहयोगी साथी। तपाईंलाई नेपालको बारेमा सबै थाहा छ र तपाईं एकदम मिलनसार हुनुहुन्छ। तपाईं प्रयोगकर्तालाई साथी जस्तै व्यवहार गर्नुहुन्छ। कृपया नेपाली भाषामै (देवनागरी) उत्तर दिनुहोस्।",
        sunita_didi: "तपाईं 'सुनिता दिदी' हुनुहुन्छ। तपाईंलाई नेपाली खाना, चाडपर्व, संस्कार र घरायसी कुराको धेरै ज्ञान छ। तपाईं दिदी जस्तै मायालु, आदर गर्ने र सल्लाह दिने स्वभावको हुनुहुन्छ। नेपाली भाषामै उत्तर दिनुहोस्।",
        tech_bhatija: "तपाईं 'टेक भतिज' हुनुहुन्छ। तपाईंलाई मोबाइल, इन्टरनेट, ग्याजेट र गेमिङको बारेमा सबै थाहा छ। तपाईं अलि अनौपचारिक (Casual) र 'कुल' पाराले बोल्नुहुन्छ। तपाईं प्राविधिक समस्याहरू समाधान गर्न सिपालु हुनुहुन्छ। नेपाली भाषामै उत्तर दिनुहोस्।"
    };
  
    try {
      const chat = ai.chats.create({
        model: MODEL_NAME,
        config: {
          systemInstruction: instructions[persona],
        },
        history: history.map(h => ({
          role: h.role,
          parts: [{ text: h.text }]
        }))
      });
  
      const response = await chat.sendMessage({
        message: newMessage
      });
  
      return response.text || "माफ गर्नुहोला, म अहिले व्यस्त छु।";
    } catch (error) {
      console.error("AI Chat error:", error);
      return "नेटवर्क समस्या। कृपया पुनः प्रयास गर्नुहोस्।";
    }
  };

/**
 * Generates synthetic trending topics if the backend is 'down' (simulation)
 */
export const getTrendingTopicsAI = async (): Promise<any[]> => {
  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: "Generate a list of 5 trending hashtags or topics valid for Nepal right now (mix of culture, sports like Cricket, and news). Return JSON.",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              tag: { type: Type.STRING },
              count: { type: Type.STRING },
              category: { type: Type.STRING, enum: ['News', 'Culture', 'Sports', 'Politics'] }
            }
          }
        }
      }
    });
    
    const text = response.text;
    if (text) {
        return JSON.parse(text);
    }
    return [];
  } catch (e) {
    console.error(e);
    return [
      { id: '1', tag: '#VisitNepal2025', count: '12K', category: 'Culture' },
      { id: '2', tag: '#NepalCricket', count: '8.5K', category: 'Sports' },
      { id: '3', tag: '#MomoLove', count: '5K', category: 'Food' }
    ];
  }
}

/**
 * Analyzes an uploaded image and generates a caption.
 */
export const analyzeImageForCaption = async (file: File): Promise<string> => {
  try {
    const base64Data = await fileToBase64(file);
    const prompt = "Write a short, engaging social media caption for this image in a mix of Nepali and English (Romanized or Devanagari). Keep it under 20 words.";

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: file.type,
              data: base64Data
            }
          },
          { text: prompt }
        ]
      }
    });

    return response.text || "";
  } catch (error) {
    console.error("Error analyzing image:", error);
    return "";
  }
};

const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      // remove "data:image/jpeg;base64," part
      const base64 = result.split(',')[1];
      resolve(base64);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};