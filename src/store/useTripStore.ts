import { create } from 'zustand';

export type Budget = 'budget' | 'moderate' | 'luxury';
export type Pace = 'relaxed' | 'moderate' | 'fast';

export interface TripConstraints {
  destination: string;
  startDate: string;
  endDate: string;
  budget: Budget;
  pace: Pace;
  interests: string[];
  mobilityNeeds: string;
}

export interface ItineraryDay {
  day: number;
  date: string;
  activities: {
    time: string;
    title: string;
    description: string;
    location?: string;
  }[];
}

interface TripState {
  constraints: TripConstraints;
  itinerary: ItineraryDay[] | null;
  isLoading: boolean;
  setConstraints: (constraints: Partial<TripConstraints>) => void;
  setItinerary: (itinerary: ItineraryDay[]) => void;
  setIsLoading: (isLoading: boolean) => void;
  reset: () => void;
}

const defaultConstraints: TripConstraints = {
  destination: '',
  startDate: '',
  endDate: '',
  budget: 'moderate',
  pace: 'moderate',
  interests: [],
  mobilityNeeds: '',
};

export const useTripStore = create<TripState>((set) => ({
  constraints: defaultConstraints,
  itinerary: null,
  isLoading: false,
  setConstraints: (newConstraints) =>
    set((state) => ({
      constraints: { ...state.constraints, ...newConstraints },
    })),
  setItinerary: (itinerary) => set({ itinerary }),
  setIsLoading: (isLoading) => set({ isLoading }),
  reset: () => set({ constraints: defaultConstraints, itinerary: null, isLoading: false }),
}));
