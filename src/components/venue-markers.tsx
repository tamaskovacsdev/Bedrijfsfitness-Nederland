"use client";

import { useEffect, useRef, useCallback, useState } from "react";
import { useMap, AdvancedMarker, InfoWindow } from "@vis.gl/react-google-maps";
import { Venue } from "@/types";
import { VenuePopup } from "./venue-popup";

const DEFAULT_ZOOM = 7;
const SELECTED_ZOOM = 10;

interface VenueMarkersProps {
  venues: Venue[];
  selectedVenueId: number | null;
  onSelectVenue: (venue: Venue | null) => void;
}

function VenueMarkerItem({
  venue,
  isSelected,
  onSelect,
  onAnchorReady,
}: {
  venue: Venue;
  isSelected: boolean;
  onSelect: () => void;
  onAnchorReady: (marker: google.maps.marker.AdvancedMarkerElement | null) => void;
}) {
  return (
    <AdvancedMarker
      position={{ lat: venue.latitude, lng: venue.longitude }}
      title={venue.name}
      onClick={onSelect}
      ref={(marker) => {
        if (isSelected) onAnchorReady(marker);
      }}
    />
  );
}

export function VenueMarkers({
  venues,
  selectedVenueId,
  onSelectVenue,
}: VenueMarkersProps) {
  const map = useMap();
  const prevZoomRef = useRef<number | null>(null);
  const [anchor, setAnchor] = useState<google.maps.marker.AdvancedMarkerElement | null>(null);

  const selectedVenue = venues.find((v) => v.id === selectedVenueId) ?? null;

  // Zoom in on selected venue, zoom out on deselect
  useEffect(() => {
    if (!map) return;

    if (selectedVenue) {
      prevZoomRef.current = map.getZoom() ?? DEFAULT_ZOOM;
      map.panTo({ lat: selectedVenue.latitude, lng: selectedVenue.longitude });
      map.setZoom(SELECTED_ZOOM);
    } else if (prevZoomRef.current !== null) {
      map.setZoom(prevZoomRef.current);
      prevZoomRef.current = null;
    }
  }, [map, selectedVenue]);

  const handleClose = useCallback(() => {
    setAnchor(null);
    onSelectVenue(null);
  }, [onSelectVenue]);

  return (
    <>
      {venues.map((venue) => (
        <VenueMarkerItem
          key={venue.id}
          venue={venue}
          isSelected={venue.id === selectedVenueId}
          onSelect={() => onSelectVenue(venue)}
          onAnchorReady={setAnchor}
        />
      ))}

      {selectedVenue && anchor && (
        <InfoWindow
          anchor={anchor}
          onCloseClick={handleClose}
        >
          <VenuePopup venue={selectedVenue} />
        </InfoWindow>
      )}
    </>
  );
}
