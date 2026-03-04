"use client";

import { memo, useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Venue } from "@/types";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface VenueCardProps {
  venue: Venue;
  isSelected: boolean;
  onSelect: (venue: Venue) => void;
}

export const VenueCard = memo(function VenueCard({
  venue,
  isSelected,
  onSelect,
}: VenueCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className={cn(
        "cursor-pointer transition-shadow hover:shadow-md rounded-[5px]",
        isSelected && "ring-2 ring-accent"
      )}
      onClick={() => onSelect(venue)}
    >
      <div className="relative w-full" style={{ aspectRatio: "305 / 155" }}>
        {imgError ? (
          <div className="w-full h-full rounded-[5px] bg-gray-200 flex items-center justify-center text-gray-400 text-xs">
            No image
          </div>
        ) : (
          <Image
            src={venue.mainPhotoUri}
            alt={venue.name}
            fill
            className="object-cover rounded-[5px]"
            sizes="305px"
            onError={() => setImgError(true)}
          />
        )}
      </div>

      <div className="pt-2 pb-1">
        <h3 className="font-bold text-brand-dark text-lg leading-none truncate">
          {venue.name}
        </h3>
        <p className="font-medium text-gray-500 text-sm leading-none mt-1.5 truncate">
          {venue.addressLine1}, {venue.addressLine2}
        </p>
        <Button
          variant="default"
          onClick={(e) => {
            e.stopPropagation();
            onSelect(venue);
          }}
          className="mt-2 h-[26px] bg-accent text-white text-xs font-semibold pl-5 pr-4 clip-arrow hover:brightness-110 rounded-none"
        >
          view location <ArrowRight className="!size-3" />
        </Button>
      </div>
    </div>
  );
});
