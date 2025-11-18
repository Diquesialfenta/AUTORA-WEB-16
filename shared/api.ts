/**
 * Shared code between client and server
 * Useful to share types between client and server
 * and/or small pure JS functions that can be used on both client and server
 */

/**
 * Example response type for /api/demo
 */
export interface DemoResponse {
  message: string;
}

// Shared types for Obras (Works)
export interface PurchaseLink {
  label: string;
  url: string;
}

export interface WorkDTO {
  id: string;
  slug: string;
  title: string;
  synopsis: string;
  date: string; // ISO date string (YYYY-MM-DD)
  genre: string;
  coverUrl?: string | null;
  purchaseLinks?: PurchaseLink[] | null;
  createdAt?: string;
}

export interface WorksListResponse {
  items: WorkDTO[];
}

export interface WorkCreateResponse {
  item: WorkDTO;
}
