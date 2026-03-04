"use client";

import { Venue } from "@/types";

interface VenuePopupProps {
  venue: Venue;
}

export function VenuePopup({ venue }: VenuePopupProps) {
  return (
    <div className="p-3 pr-8 min-w-[200px] max-w-[280px] font-sans">
      <h3 className="font-bold text-brand-dark text-sm">{venue.name}</h3>
      <p className="text-xs text-gray-600 mt-1">
        {venue.addressLine1}
        <br />
        {venue.addressLine2}
      </p>
      {venue.phone && (
        <p className="text-xs text-gray-600 mt-1">
          <a href={`tel:${venue.phone}`} className="hover:text-accent">
            {venue.phone}
          </a>
        </p>
      )}
      {venue.homepage && (
        <a
          href={
            venue.homepage.startsWith("http")
              ? venue.homepage
              : `https://${venue.homepage}`
          }
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-2 text-xs font-semibold text-accent hover:underline"
        >
          Visit website →
        </a>
      )}
      <span className="inline-block mt-1 ml-2 text-xs bg-accent/10 text-accent px-2 py-0.5 rounded-full capitalize">
        {venue.tag}
      </span>
    </div>
  );
}
