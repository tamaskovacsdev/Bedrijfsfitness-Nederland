export interface Venue {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  addressLine1: string;
  addressLine2: string;
  phone: string;
  homepage: string;
  remarks: string;
  chainId: string | null;
  mainPhotoUri: string;
  tag: VenueTag;
}

export type VenueTag = string;

export type ViewMode = "grid" | "list";

export interface FilterState {
  city: string;
  tag: string;
}
