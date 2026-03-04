"use client";

import { FilterState } from "@/types";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface FilterBarProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  cities: string[];
  tags: string[];
}

const ALL = "__all__";

export function FilterBar({
  filters,
  onFilterChange,
  cities,
  tags,
}: FilterBarProps) {
  return (
    <div className="flex items-center gap-4 px-4 sm:px-8 h-[90px] overflow-x-auto scrollbar-none">
      <Select
        value={filters.city || ALL}
        onValueChange={(v) =>
          onFilterChange({ ...filters, city: v === ALL ? "" : v })
        }
      >
        <SelectTrigger
          className="w-[193px] h-[39px] rounded-none"
          aria-label="Filter on city"
        >
          <SelectValue placeholder="Filter on city" />
        </SelectTrigger>
        <SelectContent position="popper" sideOffset={4}>
          <SelectItem value={ALL}>Filter on city</SelectItem>
          {cities.map((city) => (
            <SelectItem key={city} value={city}>
              {city}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        value={filters.tag || ALL}
        onValueChange={(v) =>
          onFilterChange({ ...filters, tag: v === ALL ? "" : v })
        }
      >
        <SelectTrigger
          className="w-[193px] h-[39px] rounded-none"
          aria-label="Filter on type"
        >
          <SelectValue placeholder="Filter on type" />
        </SelectTrigger>
        <SelectContent position="popper" sideOffset={4}>
          <SelectItem value={ALL}>Filter on type</SelectItem>
          {tags.map((tag) => (
            <SelectItem key={tag} value={tag}>
              {tag}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
