"use client";

import { useRef, useEffect } from "react";
import { useVirtualizer } from "@tanstack/react-virtual";
import { Loader2 } from "lucide-react";
import { Venue, ViewMode } from "@/types";
import { VenueCard } from "./venue-card";
import { ViewToggle } from "./view-toggle";

interface VenueListProps {
  venues: Venue[];
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  selectedVenueId: number | null;
  onSelectVenue: (venue: Venue) => void;
  hasMore: boolean;
  onLoadMore: () => void;
}

export function VenueList({
  venues,
  viewMode,
  onViewModeChange,
  selectedVenueId,
  onSelectVenue,
  hasMore,
  onLoadMore,
}: VenueListProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const columns = viewMode === "grid" ? 2 : 1;
  const rowCount = Math.ceil(venues.length / columns);
  const totalRows = rowCount + (hasMore ? 1 : 0);

  const virtualizer = useVirtualizer({
    count: totalRows,
    getScrollElement: () => scrollRef.current,
    estimateSize: () => 276,
    overscan: 5,
    gap: 16,
  });

  const virtualItems = virtualizer.getVirtualItems();

  useEffect(() => {
    const lastItem = virtualItems.at(-1);
    if (!lastItem) return;
    if (lastItem.index >= rowCount && hasMore) {
      onLoadMore();
    }
  }, [virtualItems, hasMore, rowCount, onLoadMore]);

  useEffect(() => {
    if (selectedVenueId === null) return;
    const idx = venues.findIndex((v) => v.id === selectedVenueId);
    if (idx === -1) return;
    const row = Math.floor(idx / columns);
    virtualizer.scrollToIndex(row, { align: "center", behavior: "smooth" });
  }, [selectedVenueId, venues, columns, virtualizer]);

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <div className="px-4 sm:px-8 pt-4 pb-3">
        <ViewToggle mode={viewMode} onChange={onViewModeChange} />
      </div>

      <div
        ref={scrollRef}
        className="overflow-y-scroll scrollbar-none flex-1 px-4 sm:px-8 pb-4"
      >
        {venues.length === 0 ? (
          <div className="flex items-center justify-center h-40 text-gray-400 text-sm">
            No venues match your filters.
          </div>
        ) : (
          <div
            className="relative w-full"
            style={{ height: virtualizer.getTotalSize() }}
          >
            {virtualItems.map((virtualRow) => {
              const isSentinel = virtualRow.index >= rowCount;

              if (isSentinel) {
                return (
                  <div
                    key="sentinel"
                    data-index={virtualRow.index}
                    ref={virtualizer.measureElement}
                    className="absolute left-0 w-full flex justify-center py-6"
                    style={{
                      transform: `translateY(${virtualRow.start}px)`,
                    }}
                  >
                    <Loader2 className="h-5 w-5 text-accent animate-spin" />
                  </div>
                );
              }

              const startIdx = virtualRow.index * columns;
              const rowVenues = venues.slice(startIdx, startIdx + columns);

              return (
                <div
                  key={virtualRow.index}
                  data-index={virtualRow.index}
                  ref={virtualizer.measureElement}
                  className="absolute left-0 w-full"
                  style={{
                    transform: `translateY(${virtualRow.start}px)`,
                  }}
                >
                  <div
                    className={
                      viewMode === "grid"
                        ? "grid grid-cols-2 gap-4"
                        : "flex flex-col"
                    }
                  >
                    {rowVenues.map((venue) => (
                      <VenueCard
                        key={venue.id}
                        venue={venue}
                        isSelected={venue.id === selectedVenueId}
                        onSelect={onSelectVenue}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
