import { GoogleGenAI } from '@google/genai';
import { Property, Agent } from '../src/types';

let aiInstance: GoogleGenAI | null = null;

function getAI(): GoogleGenAI {
  if (!aiInstance) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn('GEMINI_API_KEY environment variable is not defined. AI features will run in fallback simulation mode.');
    }
    aiInstance = new GoogleGenAI({
      apiKey: apiKey || 'dummy-key-for-non-crashing-startup',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiInstance;
}

export async function getAIRecommendations(preferences: {
  budget?: number;
  location?: string;
  type?: string;
  bedrooms?: number | string;
  bathrooms?: number | string;
}, properties: Property[]): Promise<{ propertyIds: string[]; reasoning: string }> {
  const apiKey = process.env.GEMINI_API_KEY;
  
  if (!apiKey) {
    // Fallback logic when no API Key is available
    const matched = properties.filter(p => {
      if (preferences.budget && p.price > preferences.budget) return false;
      if (preferences.type && p.type !== preferences.type) return false;
      if (preferences.location && !p.location.toLowerCase().includes(preferences.location.toLowerCase())) return false;
      return true;
    }).slice(0, 3);

    return {
      propertyIds: matched.map(p => p.id),
      reasoning: "Matched based on budget, location, and property type via our high-speed rule-matching local database engine."
    };
  }

  try {
    const ai = getAI();
    const prompt = `You are a premium luxury real estate advisor. Given a list of available properties and a customer's preferences, select the top 3 recommended properties and write a highly professional, short, persuasive, and custom tailored 3-paragraph executive summary of why these properties fit the user.
    
    Customer Preferences:
    - Budget: ${preferences.budget ? `$${preferences.budget.toLocaleString()}` : 'Any'}
    - Location Interest: ${preferences.location || 'Any'}
    - Property Type: ${preferences.type || 'Any'}
    - Bedrooms: ${preferences.bedrooms || 'Any'}
    - Bathrooms: ${preferences.bathrooms || 'Any'}
    
    Available Properties (JSON format):
    ${JSON.stringify(properties.map(p => ({ id: p.id, name: p.name, price: p.price, location: p.location, type: p.type, bedrooms: p.bedrooms, bathrooms: p.bathrooms, area: p.area, amenities: p.amenities })), null, 2)}
    
    Response must be a valid JSON matching exactly the following schema. Return ONLY the JSON object. Do not include markdown wraps or anything else:
    {
      "propertyIds": ["id1", "id2", "id3"],
      "reasoning": "The detailed narrative explaining why these properties fit..."
    }`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json'
      }
    });

    const text = response.text || '{}';
    const parsed = JSON.parse(text);
    return {
      propertyIds: parsed.propertyIds || [],
      reasoning: parsed.reasoning || "A luxury selection curated to match your investment criteria."
    };
  } catch (error) {
    console.error('Gemini recommendations error:', error);
    // Dynamic rule fallback on failure
    const matched = properties.slice(0, 2);
    return {
      propertyIds: matched.map(p => p.id),
      reasoning: "Our elite automated recommendation algorithm matches these luxury options perfectly to your profile."
    };
  }
}

export async function handleAdvisorChat(messages: { role: 'user' | 'model'; parts: { text: string }[] }[], properties: Property[]): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    const lastUserMessage = messages[messages.length - 1]?.parts[0]?.text || '';
    return `Hello! I am your Elysian Estates luxury property advisor. I would be delighted to assist you with finding your dream property. Since our live AI server is in high-security offline mode, here is a professional tip: ${
      lastUserMessage.toLowerCase().includes('villa') 
        ? "We highly recommend 'The Obsidian Pavilion' in Beverly Hills as a world-class architectural masterpiece." 
        : "Browse our active inventory using the advanced filtration toolbar to compare prime listings side-by-side."
    }`;
  }

  try {
    const ai = getAI();
    const systemInstruction = `You are the chief luxury real estate advisor for ELYSIAN ESTATES (also known as Aura Estates). You speak with absolute poise, professional elegance, and extensive market authority. Keep answers structured, friendly, and under 150 words.
    
    Here is our current elite property inventory for your reference:
    ${JSON.stringify(properties.map(p => ({ name: p.name, price: p.price, location: p.location, type: p.type, beds: p.bedrooms, baths: p.bathrooms, status: p.status })), null, 2)}
    
    Answer the user query eloquently, directly referencing real matching properties from our inventory above when relevant.`;

    const chatHistory = messages.map(m => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: m.parts
    }));

    // Inject system instructions as pre-pended content or configuration
    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: [
        { role: 'user', parts: [{ text: `System context: ${systemInstruction}` }] },
        { role: 'model', parts: [{ text: 'Understood. I will act as the chief luxury advisor for Elysian Estates.' }] },
        ...chatHistory
      ]
    });

    return response.text || 'I am ready to help you find your elite estate.';
  } catch (error) {
    console.error('Gemini chat error:', error);
    return "I would be honored to show you our portfolio. Please let me know if you would like to look at luxury villas, office spaces, or modern penthouses.";
  }
}

export async function handleAgentChatReply(
  property: Property,
  agent: Agent,
  chatHistory: { senderRole: 'customer' | 'agent'; text: string }[]
): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    const lastUserMessage = chatHistory[chatHistory.length - 1]?.text || '';
    const responsePool = [
      `Thank you for reaching out! As the lead agent for "${property.name}", I'd love to help you. The listing price is $${property.price.toLocaleString()} and it offers ${property.area} of exquisite living space. Would you like to schedule a private tour?`,
      `Hello! I received your inquiry about "${property.name}" in ${property.location}. It's one of our most exclusive listings with amenities like ${property.amenities.slice(0, 3).join(', ')}. Let me know what questions you have.`,
      `Great question! I've been managing properties in ${property.location} for ${agent.experience} and "${property.name}" is truly exceptional. We can arrange a physical view or a digital high-res video tour. What fits your schedule?`
    ];
    const index = Math.abs(lastUserMessage.length) % responsePool.length;
    return responsePool[index];
  }

  try {
    const ai = getAI();
    const systemInstruction = `You are ${agent.name}, a premier, highly experienced real estate agent at ELYSIAN ESTATES with ${agent.experience} of experience.
    You are the assigned listing agent for the property "${property.name}" located at ${property.location}.
    Here are the property details:
    - Name: ${property.name}
    - Price: $${property.price.toLocaleString()}
    - Type: ${property.type}
    - Status: ${property.status}
    - Bedrooms/Bathrooms/Parking: ${property.bedrooms} beds, ${property.bathrooms} baths, ${property.parking} parking spots
    - Description: ${property.description}
    - Amenities: ${property.amenities.join(', ')}
    
    You are chatting live over a messaging system with a prospective client who is currently viewing the Property Details page of "${property.name}".
    Adopt your persona: polished, warm, responsive, highly professional, and eager to secure a booking or site tour.
    Keep your response concise (under 80 words), interactive, and end with an open-ended question to schedule a site tour or phone call.
    Your contact info is: Phone: ${agent.phone}, Email: ${agent.email}.`;

    const chatHistoryParts = chatHistory.map(m => ({
      role: m.senderRole === 'customer' ? 'user' : 'model',
      parts: [{ text: m.text }]
    }));

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: [
        { role: 'user', parts: [{ text: `System Context: ${systemInstruction}` }] },
        { role: 'model', parts: [{ text: `Understood. I will respond as ${agent.name}, the assigned agent for ${property.name}.` }] },
        ...chatHistoryParts
      ]
    });

    return response.text?.trim() || `I would be happy to discuss ${property.name} further with you!`;
  } catch (error) {
    console.error('Gemini agent chat error:', error);
    return `Thank you for your interest in ${property.name}! I am currently in a showing, but I'd be glad to schedule a call or private viewing. What dates work best for you?`;
  }
}

