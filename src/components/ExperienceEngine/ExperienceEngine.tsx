'use client';

import { useTripStore } from '@/store/useTripStore';
import { Clock, MapPin } from 'lucide-react';

export default function ExperienceEngine() {
  const { itinerary, isLoading } = useTripStore();

  if (isLoading) {
    return (
      <div className="p-8 text-center animate-pulse text-zinc-500">
        <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p>Crafting your perfect itinerary...</p>
      </div>
    );
  }

  if (!itinerary) {
    return null;
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <h3 className="text-3xl font-bold tracking-tight mb-6">Your Personalized Journey</h3>
      
      <div className="grid gap-6">
        {itinerary.map((day) => (
          <div key={day.day} className="bg-white dark:bg-zinc-900 rounded-2xl p-6 shadow-sm border border-zinc-200 dark:border-zinc-800">
            <h4 className="text-xl font-bold mb-4 flex items-center gap-2">
              <span className="bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300 py-1 px-3 rounded-full text-sm">
                Day {day.day}
              </span>
              <span className="text-zinc-500 dark:text-zinc-400 text-sm">{day.date}</span>
            </h4>
            
            <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-zinc-300 dark:before:via-zinc-700 before:to-transparent">
              {day.activities.map((activity, idx) => (
                <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white dark:border-zinc-900 bg-blue-500 text-white shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow">
                    <Clock className="w-4 h-4" />
                  </div>
                  
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/50 shadow-sm">
                    <div className="flex items-center justify-between mb-1">
                      <h5 className="font-semibold text-lg">{activity.title}</h5>
                      <span className="text-xs font-medium text-blue-600 dark:text-blue-400">{activity.time}</span>
                    </div>
                    <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-2">{activity.description}</p>
                    {activity.location && (
                      <div className="flex items-center gap-1 text-xs text-zinc-500 dark:text-zinc-500">
                        <MapPin className="w-3 h-3" />
                        {activity.location}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
