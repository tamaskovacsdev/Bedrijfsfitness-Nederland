"use client";

import { ReactNode } from "react";

interface VenueLayoutProps {
  filterBar: ReactNode;
  listPanel: ReactNode;
  mapPanel: ReactNode;
}

export function VenueLayout({ filterBar, listPanel, mapPanel }: VenueLayoutProps) {
  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="flex shrink-0 border-y border-[#DDD]">
        <div className="w-full lg:w-[630px] shrink-0">
          {filterBar}
        </div>
      </div>

      <div className="flex flex-col lg:flex-row flex-1 overflow-hidden">
        <div className="order-2 lg:order-1 w-full lg:w-[630px] shrink-0 flex flex-col overflow-hidden border-b lg:border-b-0 lg:border-r border-[#DDD] flex-1 lg:h-auto">
          {listPanel}
        </div>
        <div className="order-1 lg:order-2 flex-1 relative h-[40vh] lg:h-auto min-h-0">
          {mapPanel}
        </div>
      </div>
    </div>
  );
}
