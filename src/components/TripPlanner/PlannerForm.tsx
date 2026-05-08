'use client';

import { useState } from 'react';
import { useTripStore, Budget, Pace } from '@/store/useTripStore';
import { generateItinerary } from '@/services/gemini';
import { Plane, Calendar, MapPin, Compass, DollarSign, Activity } from 'lucide-react';

export default function PlannerForm() {
  const { constraints, setConstraints, setItinerary, setIsLoading, isLoading } = useTripStore();
  const [step, setStep] = useState(1);

  const handleNext = () => setStep((s) => s + 1);
  const handlePrev = () => setStep((s) => s - 1);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const itinerary = await generateItinerary(constraints);
      setItinerary(itinerary);
    } catch (error) {
      console.error(error);
      alert('Failed to generate itinerary. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-xl p-8 max-w-2xl w-full mx-auto border border-zinc-200 dark:border-zinc-800">
      <h2 className="text-2xl font-bold mb-6 text-zinc-900 dark:text-zinc-50 flex items-center gap-2">
        <Compass className="w-6 h-6 text-blue-500" />
        Design Your Experience
      </h2>

      <form onSubmit={step === 3 ? handleSubmit : (e) => { e.preventDefault(); handleNext(); }}>
        {step === 1 && (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1 flex items-center gap-2">
                <MapPin className="w-4 h-4" /> Destination
              </label>
              <input
                type="text"
                required
                placeholder="e.g., Tokyo, Japan"
                className="w-full p-3 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent focus:ring-2 focus:ring-blue-500 outline-none transition"
                value={constraints.destination}
                onChange={(e) => setConstraints({ destination: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1 flex items-center gap-2">
                  <Calendar className="w-4 h-4" /> Start Date
                </label>
                <input
                  type="date"
                  required
                  className="w-full p-3 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent focus:ring-2 focus:ring-blue-500 outline-none transition"
                  value={constraints.startDate}
                  onChange={(e) => setConstraints({ startDate: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1 flex items-center gap-2">
                  <Calendar className="w-4 h-4" /> End Date
                </label>
                <input
                  type="date"
                  required
                  className="w-full p-3 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent focus:ring-2 focus:ring-blue-500 outline-none transition"
                  value={constraints.endDate}
                  onChange={(e) => setConstraints({ endDate: e.target.value })}
                />
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1 flex items-center gap-2">
                <DollarSign className="w-4 h-4" /> Budget Level
              </label>
              <select
                className="w-full p-3 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent focus:ring-2 focus:ring-blue-500 outline-none transition"
                value={constraints.budget}
                onChange={(e) => setConstraints({ budget: e.target.value as Budget })}
              >
                <option value="budget">Budget-Friendly</option>
                <option value="moderate">Moderate</option>
                <option value="luxury">Luxury</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1 flex items-center gap-2">
                <Activity className="w-4 h-4" /> Pace
              </label>
              <select
                className="w-full p-3 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent focus:ring-2 focus:ring-blue-500 outline-none transition"
                value={constraints.pace}
                onChange={(e) => setConstraints({ pace: e.target.value as Pace })}
              >
                <option value="relaxed">Relaxed (1-2 activities/day)</option>
                <option value="moderate">Moderate (3-4 activities/day)</option>
                <option value="fast">Fast (Packed schedule)</option>
              </select>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                Specific Interests (comma separated)
              </label>
              <input
                type="text"
                placeholder="e.g., museums, local food, hiking"
                className="w-full p-3 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent focus:ring-2 focus:ring-blue-500 outline-none transition"
                value={constraints.interests.join(', ')}
                onChange={(e) => setConstraints({ interests: e.target.value.split(',').map(s => s.trim()) })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                Mobility Needs or Restrictions
              </label>
              <input
                type="text"
                placeholder="e.g., wheelchair accessible, no stairs"
                className="w-full p-3 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent focus:ring-2 focus:ring-blue-500 outline-none transition"
                value={constraints.mobilityNeeds}
                onChange={(e) => setConstraints({ mobilityNeeds: e.target.value })}
              />
            </div>
          </div>
        )}

        <div className="mt-8 flex justify-between">
          {step > 1 && (
            <button
              type="button"
              onClick={handlePrev}
              className="px-6 py-2 rounded-full border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
            >
              Back
            </button>
          )}
          <div className={step === 1 ? 'ml-auto' : ''}>
            <button
              type="submit"
              disabled={isLoading}
              className="px-6 py-2 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-medium transition flex items-center gap-2 disabled:opacity-50"
            >
              {isLoading ? (
                'Thinking...'
              ) : step === 3 ? (
                <>Generate Itinerary <Plane className="w-4 h-4" /></>
              ) : (
                'Next'
              )}
            </button>
          </div>
        </div>
      </form>

      <div className="flex gap-2 justify-center mt-6">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className={`h-1.5 w-8 rounded-full transition-colors ${
              i <= step ? 'bg-blue-600' : 'bg-zinc-200 dark:bg-zinc-800'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
