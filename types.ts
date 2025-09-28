/// <reference types="vite/client" />

export interface SearchResultItem {
    similarity: number;
    speaker: string;
    text: string;
    timestamp: [number, number];
}

export interface QueryResult {
    query: string;
    results: SearchResultItem[];
    uuid: string;
}

export interface UploadResponse {
    uuid: string;
}

// Vite environment variable types for ImportMeta
interface ImportMetaEnv {
  readonly VITE_API_BASE_URL: string;
  // add other env variables here
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
