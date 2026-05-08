'use client';

import { useLoadScript, GoogleMap, Marker } from '@react-google-maps/api';
import { useTripStore } from '@/store/useTripStore';
import { Map as MapIcon } from 'lucide-react';

const mapContainerStyle = {
  width: '100%',
  height: '100%',
  borderRadius: '1rem',
};

const defaultCenter = {
  lat: 48.8566, // Default Paris
  lng: 2.3522,
};

function MapRenderer({ apiKey }: { apiKey: string }) {
  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: apiKey,
  });

  const { itinerary } = useTripStore();

  if (loadError) {
    return (
      <div className="w-full h-full p-1 bg-white dark:bg-zinc-900 rounded-2xl shadow-lg border border-zinc-200 dark:border-zinc-800">
        <div className="w-full h-full flex flex-col items-center justify-center bg-red-50 dark:bg-red-950/20 rounded-[0.875rem] text-red-500 p-6 text-center">
          <MapIcon className="w-12 h-12 mb-4 opacity-50" />
          <p>Failed to load map. Check your API key.</p>
        </div>
      </div>
    );
  }

  if (!isLoaded) {
    return <div className="w-full h-full bg-zinc-100 dark:bg-zinc-800 rounded-2xl animate-pulse" />;
  }

  return (
    <div className="w-full h-full p-1 bg-white dark:bg-zinc-900 rounded-2xl shadow-lg border border-zinc-200 dark:border-zinc-800">
      <GoogleMap
        mapContainerStyle={mapContainerStyle}
        zoom={12}
        center={defaultCenter}
        options={{
          disableDefaultUI: true,
          zoomControl: true,
        }}
      >
        <Marker position={defaultCenter} />
      </GoogleMap>
    </div>
  );
}

export default function InteractiveMap() {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  const isInvalidKey = !apiKey || apiKey.includes('your_google_maps_api_key_here');

  if (isInvalidKey) {
    return (
      <div className="w-full h-full p-1 bg-white dark:bg-zinc-900 rounded-2xl shadow-lg border border-zinc-200 dark:border-zinc-800">
        <div className="w-full h-full flex flex-col items-center justify-center bg-zinc-50 dark:bg-zinc-950/50 rounded-[0.875rem] border border-dashed border-zinc-300 dark:border-zinc-700 text-zinc-500 p-6 text-center">
          <MapIcon className="w-12 h-12 mb-4 opacity-50" />
          <h3 className="text-lg font-medium text-zinc-900 dark:text-zinc-100 mb-2">Interactive Map</h3>
          <p className="text-sm max-w-sm">
            To view the interactive map, please add a valid Google Maps API Key to your <code className="bg-zinc-200 dark:bg-zinc-800 px-1 py-0.5 rounded text-zinc-700 dark:text-zinc-300">.env.local</code> file.
          </p>
        </div>
      </div>
    );
  }

  return <MapRenderer apiKey={apiKey} />;
}
