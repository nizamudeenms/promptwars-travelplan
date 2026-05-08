import { describe, it, expect } from 'vitest';
import { generateItinerary } from './gemini';
import { TripConstraints } from '../store/useTripStore';

describe('Itinerary Generation Logic', () => {
  it('should return mock data when API key is missing', async () => {
    // Ensure API key is missing for this test environment
    process.env.GEMINI_API_KEY = '';

    const mockConstraints: TripConstraints = {
      destination: 'Test City',
      startDate: '2026-06-01',
      endDate: '2026-06-03',
      budget: 'budget',
      pace: 'relaxed',
      interests: ['parks'],
      mobilityNeeds: 'none'
    };

    const itinerary = await generateItinerary(mockConstraints);

    expect(itinerary).toBeDefined();
    expect(itinerary.length).toBeGreaterThan(0);
    expect(itinerary[0].activities).toBeDefined();
    // Since it's mock data, we know it returns 'Test City' somewhere in title
    expect(itinerary[0].activities[0].title).toContain('Test City');
  });
});
