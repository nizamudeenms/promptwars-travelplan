'use client';

import PlannerForm from '@/components/TripPlanner/PlannerForm';
import ExperienceEngine from '@/components/ExperienceEngine/ExperienceEngine';
import InteractiveMap from '@/components/Map/InteractiveMap';
import { useTripStore } from '@/store/useTripStore';

export default function Home() {
  const { itinerary } = useTripStore();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-[calc(100vh-8rem)]">
      {/* Left Column - Planner & Itinerary */}
      <div className="lg:col-span-5 flex flex-col gap-8 h-full overflow-y-auto pr-2 custom-scrollbar">
        {!itinerary ? (
          <div className="flex-1 flex flex-col justify-center">
            <div className="mb-10 text-center lg:text-left">
              <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight mb-4 bg-gradient-to-br from-zinc-900 to-zinc-500 dark:from-white dark:to-zinc-400 bg-clip-text text-transparent">
                Your Next Adventure Awaits
              </h1>
              <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-md mx-auto lg:mx-0">
                Let Vagabond AI design a personalized itinerary that matches your unique style, budget, and pace.
              </p>
            </div>
            <PlannerForm />
          </div>
        ) : (
          <ExperienceEngine />
        )}
      </div>

      {/* Right Column - Map */}
      <div className="lg:col-span-7 h-[50vh] lg:h-full relative rounded-2xl overflow-hidden">
        <InteractiveMap />
      </div>
    </div>
  );
}
