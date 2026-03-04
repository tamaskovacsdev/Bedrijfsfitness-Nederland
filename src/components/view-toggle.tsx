"use client";

import { LayoutGrid, List } from "lucide-react";
import { ViewMode } from "@/types";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

interface ViewToggleProps {
  mode: ViewMode;
  onChange: (mode: ViewMode) => void;
}

export function ViewToggle({ mode, onChange }: ViewToggleProps) {
  return (
    <ToggleGroup
      type="single"
      value={mode}
      onValueChange={(v) => {
        if (v) onChange(v as ViewMode);
      }}
      className="bg-[#D9D9D9] rounded-[5px] p-0.5 gap-0.5"
    >
      <ToggleGroupItem
        value="grid"
        aria-label="Grid view"
        className="w-[25px] h-[25px] rounded-[5px] p-0 min-w-0 data-[state=on]:bg-white data-[state=on]:text-[#666] data-[state=on]:border data-[state=on]:border-gray-300 text-[#666]"
      >
        <LayoutGrid className="!size-[13px]" />
      </ToggleGroupItem>
      <ToggleGroupItem
        value="list"
        aria-label="List view"
        className="w-[25px] h-[25px] rounded-[5px] p-0 min-w-0 data-[state=on]:bg-white data-[state=on]:text-[#666] data-[state=on]:border data-[state=on]:border-gray-300 text-[#666]"
      >
        <List className="!size-[13px]" />
      </ToggleGroupItem>
    </ToggleGroup>
  );
}
