"use client";

import { APIProvider, Map } from "@vis.gl/react-google-maps";
import { Venue } from "@/types";
import { VenueMarkers } from "./venue-markers";

const NETHERLANDS_CENTER = { lat: 52.3, lng: 5.3 };
const DEFAULT_ZOOM = 7;

interface VenueMapProps {
  venues: Venue[];
  selectedVenueId: number | null;
  onSelectVenue: (venue: Venue | null) => void;
}

export function VenueMap({
  venues,
  selectedVenueId,
  onSelectVenue,
}: VenueMapProps) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ?? "";

  return (
    <APIProvider apiKey={apiKey}>
      <Map
        defaultCenter={NETHERLANDS_CENTER}
        defaultZoom={DEFAULT_ZOOM}
        gestureHandling="greedy"
        mapTypeControl={false}
        mapId="bedrijfsfitness-map"
        className="w-full h-full"
      >
        <VenueMarkers
          venues={venues}
          selectedVenueId={selectedVenueId}
          onSelectVenue={onSelectVenue}
        />
      </Map>
    </APIProvider>
  );
}
