export type DiscoveryFilters = {
  distanceKm?: number;
  minAge?: number;
  maxAge?: number;
  interests?: string[];
};

export type DiscoveryProfile = {
  id: string;
  displayName: string;
  age: number;
  bio?: string;
  distanceKm?: number;
  photoUrls: string[];
  interests: string[];
};

export type DiscoveryPage = {
  items: DiscoveryProfile[];
  nextCursor?: string;
};
