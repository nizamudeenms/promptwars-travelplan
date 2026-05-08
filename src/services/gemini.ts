'use server';

import { GoogleGenAI } from '@google/genai';
import { TripConstraints, ItineraryDay } from '../store/useTripStore';

export async function generateItinerary(constraints: TripConstraints): Promise<ItineraryDay[]> {
  if (!process.env.GEMINI_API_KEY) {
    // Return mock data if no API key is present
    console.warn('No Gemini API Key found. Returning mock itinerary.');
    return getMockItinerary(constraints);
  }

  // Initialize the client inside the server action
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

  const prompt = `
    You are an expert travel planner. Create a detailed daily itinerary for a trip with the following constraints:
    Destination: ${constraints.destination}
    Start Date: ${constraints.startDate}
    End Date: ${constraints.endDate}
    Budget Level: ${constraints.budget}
    Pace: ${constraints.pace}
    Interests: ${constraints.interests.join(', ')}
    Mobility Needs: ${constraints.mobilityNeeds}
    
    Return ONLY a raw JSON array of objects representing each day. Do not include markdown formatting like \`\`\`json.
    The JSON structure must exactly match this TypeScript interface:
    [{
      "day": number,
      "date": "YYYY-MM-DD",
      "activities": [
        {
          "time": "HH:MM AM/PM",
          "title": "string",
          "description": "string",
          "location": "string (optional)"
        }
      ]
    }]
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      }
    });

    const jsonText = response.text;
    if (!jsonText) throw new Error('No response from Gemini');
    
    const itinerary = JSON.parse(jsonText) as ItineraryDay[];
    return itinerary;
  } catch (error) {
    console.error('Error generating itinerary:', error);
    throw new Error('Failed to generate itinerary. Please try again later.');
  }
}

function getMockItinerary(constraints: TripConstraints): ItineraryDay[] {
  // Simple mock data for development without API keys
  return [
    {
      day: 1,
      date: constraints.startDate || '2026-06-01',
      activities: [
        {
          time: '10:00 AM',
          title: `Arrival in ${constraints.destination || 'Paris'}`,
          description: 'Check into hotel and relax.',
          location: 'City Center',
        },
        {
          time: '02:00 PM',
          title: 'Light Walk & Sightseeing',
          description: 'Explore the neighborhood to get acclimated.',
        }
      ]
    }
  ];
}
